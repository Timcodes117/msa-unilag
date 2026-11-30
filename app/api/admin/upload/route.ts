import { uploadCloudinaryImage, isCloudinaryConfigured } from "@/integrations/cloudinary/upload";
import { getAdminSession } from "@/lib/auth";

const folders: Record<string, string> = {
  news: "msa/news",
  blog: "msa/blog",
  events: "msa/events",
  leadership: "msa/leadership",
  gallery: "msa/gallery",
  sponsors: "msa/sponsors",
  "past-questions": "msa/past-questions",
};

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isCloudinaryConfigured()) {
    return Response.json({ error: "Cloudinary is not configured" }, { status: 503 });
  }

  try {
    const form = await request.formData();
    const file = form.get("file");
    const purpose = String(form.get("purpose") ?? "gallery");

    if (!file || !(file instanceof File)) {
      return Response.json({ error: "Image file is required" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const result = await uploadCloudinaryImage(buffer, file.name, folders[purpose] ?? "msa");

    return Response.json({ imageUrl: result.url, cloudinaryPublicId: result.publicId });
  } catch {
    return Response.json({ error: "Image upload failed" }, { status: 500 });
  }
}
