import "server-only";
import { createHash, createHmac, randomUUID } from "node:crypto";

function required(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} is not configured.`);
  return value;
}

export function isR2Configured() {
  return Boolean(
    process.env.R2_ACCOUNT_ID?.trim() &&
      process.env.R2_ACCESS_KEY_ID?.trim() &&
      process.env.R2_SECRET_ACCESS_KEY?.trim() &&
      process.env.R2_BUCKET_NAME?.trim() &&
      process.env.R2_PUBLIC_BASE_URL?.trim(),
  );
}

function sha256Hex(data: Buffer | string) {
  return createHash("sha256").update(data).digest("hex");
}

function hmac(key: Buffer | string, value: string) {
  return createHmac("sha256", key).update(value).digest();
}

function encodeKey(key: string) {
  return key
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");
}

function safeFilename(name: string) {
  const base = name.replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/-+/g, "-").slice(0, 80);
  return base || "upload";
}

function uploadHint(status: number, code?: string) {
  if (code === "NoSuchBucket") return "Check R2_BUCKET_NAME matches the bucket's name.";
  if (code === "SignatureDoesNotMatch") return "R2_SECRET_ACCESS_KEY doesn't match the access key.";
  if (code === "InvalidAccessKeyId" || status === 401)
    return "Check R2_ACCESS_KEY_ID (the S3 Access Key ID, not the token value) and that R2_ACCOUNT_ID is the same account. See Admin → Setup status.";
  if (status === 403) return "The token may not have Object Read & Write on this bucket.";
  return "";
}

export async function uploadR2Object(
  buffer: Buffer,
  filename: string,
  folder: string,
  contentType: string,
) {
  const accountId = required("R2_ACCOUNT_ID");
  const accessKey = required("R2_ACCESS_KEY_ID");
  const secretKey = required("R2_SECRET_ACCESS_KEY");
  const bucket = required("R2_BUCKET_NAME");
  const publicBase = required("R2_PUBLIC_BASE_URL").replace(/\/$/, "");

  const key = `${folder.replace(/^\/|\/$/g, "")}/${randomUUID()}-${safeFilename(filename)}`;
  const host = `${accountId}.r2.cloudflarestorage.com`;
  const region = "auto";
  const service = "s3";
  const now = new Date();
  const amzDate = now.toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const dateStamp = amzDate.slice(0, 8);
  const payloadHash = sha256Hex(buffer);
  const canonicalUri = `/${bucket}/${encodeKey(key)}`;
  const canonicalHeaders = `content-type:${contentType}\nhost:${host}\nx-amz-content-sha256:${payloadHash}\nx-amz-date:${amzDate}\n`;
  const signedHeaders = "content-type;host;x-amz-content-sha256;x-amz-date";
  const canonicalRequest = [
    "PUT",
    canonicalUri,
    "",
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join("\n");
  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = ["AWS4-HMAC-SHA256", amzDate, credentialScope, sha256Hex(canonicalRequest)].join("\n");
  const signingKey = hmac(hmac(hmac(hmac(`AWS4${secretKey}`, dateStamp), region), service), "aws4_request");
  const signature = createHmac("sha256", signingKey).update(stringToSign).digest("hex");

  const response = await fetch(`https://${host}${canonicalUri}`, {
    method: "PUT",
    headers: {
      "Content-Type": contentType,
      Host: host,
      "x-amz-content-sha256": payloadHash,
      "x-amz-date": amzDate,
      Authorization: `AWS4-HMAC-SHA256 Credential=${accessKey}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
    },
    body: new Uint8Array(buffer),
  });

  if (!response.ok) {
    // R2 answers with an S3-style XML error; its code says which setting is wrong.
    const body = await response.text().catch(() => "");
    const code = body.match(/<Code>([^<]+)<\/Code>/)?.[1];
    throw new Error(`R2 upload failed (${response.status}${code ? `, ${code}` : ""}). ${uploadHint(response.status, code)}`.trim());
  }

  return { key, url: `${publicBase}/${key}` };
}
