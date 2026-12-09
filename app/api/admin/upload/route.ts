import { isCloudinaryConfigured, uploadCloudinaryImage } from "@/integrations/cloudinary/upload";
import { isR2Configured, uploadR2Object } from "@/integrations/r2/upload";
import { getAdminSession } from "@/lib/auth";

const folders: Record<string, string> = {
  news: "msa/news",
  blog: "msa/blog",
  events: "msa/events",
  leadership: "msa/leadership",
  gallery: "msa/gallery",
  sponsors: "msa/sponsors",
  "past-questions": "msa/past-questions",
  associations: "msa/associations",
};

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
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

    if (isR2Configured()) {
      const result = await uploadR2Object(buffer, file.name, folder, type);
      return Response.json({ imageUrl: result.url, key: result.key });
    }

    if (isCloudinaryConfigured()) {
      if (!type.startsWith("image/")) {
        return Response.json({ error: "Set R2 to upload files that are not images." }, { status: 503 });
      }
      const result = await uploadCloudinaryImage(buffer, file.name, folder);
      return Response.json({ imageUrl: result.url, cloudinaryPublicId: result.publicId });
    }

    return Response.json({ error: "File storage is not configured. Set the R2 secrets." }, { status: 503 });
  } catch {
    return Response.json({ error: "Upload failed" }, { status: 500 });
  }
}
