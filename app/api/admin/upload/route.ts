import { isR2Configured, uploadR2Object } from "@/integrations/r2/upload";
import { getAdminSession } from "@/lib/auth";

const folders: Record<string, string> = {
  news: "msa/news",
  blog: "msa/blog",
  events: "msa/events",
  leadership: "msa/leadership",
  gallery: "msa/gallery",
  sponsors: "msa/sponsors",
  associations: "msa/associations",
  constitution: "msa/constitution",
};

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isR2Configured()) {
    return Response.json(
      {
        error:
          "R2_PUBLIC_BASE_URL is not set. In the faculty Cloudflare account, open the msa-unilag bucket, enable public access, and paste that URL.",
      },
      { status: 503 },
    );
  }

  try {
    const form = await request.formData();
    const file = form.get("file");
    const purpose = String(form.get("purpose") ?? "gallery");

    if (!file || !(file instanceof File)) {
      return Response.json({ error: "A file is required" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const folder = folders[purpose] ?? "msa";
    const type = file.type || "application/octet-stream";
    const result = await uploadR2Object(buffer, file.name, folder, type);
    return Response.json({ url: result.url, imageUrl: result.url, key: result.key });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed";
    const safe = message.startsWith("R2 ") || message.includes("is not configured") ? message : "Upload failed";
    return Response.json({ error: safe }, { status: 500 });
  }
}
