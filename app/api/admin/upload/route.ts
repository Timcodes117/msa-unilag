import { isR2Configured, uploadR2Object } from "@/integrations/r2/upload";
import { getAdminSession } from "@/lib/auth";
import { getSetupStatus, missingSettings } from "@/lib/setup-status";

/** Hosting platforms cap request bodies near 4.5 MB; refuse clearly before that. */
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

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

  const uploadsMissing = missingSettings(getSetupStatus().filter((area) => area.id === "uploads"));
  if (!isR2Configured() || uploadsMissing.length) {
    return Response.json(
      {
        error:
          `Uploads are not set up yet. Missing in the hosting settings: ${uploadsMissing.join(", ")}. See Admin → Setup status. Pasting a link still works.`,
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

    if (file.size > MAX_UPLOAD_BYTES) {
      return Response.json(
        {
          error:
            "This file is over 4 MB. Gallery photos are shrunk automatically; for other images, save a smaller copy. For videos, paste a YouTube or Google Drive link instead.",
        },
        { status: 413 },
      );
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
