"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { fail, newId, stamp, text, type ContentActionState } from "@/app/admin/form-helpers";
import { requireAdmin } from "@/lib/auth";
import {
  deleteGalleryAlbumById,
  deleteGalleryItemById,
  getGalleryAlbumById,
  getGalleryItemById,
  insertGalleryItems,
  listAlbumPhotos,
  listGalleryAlbums,
  recordActivity,
  upsertGalleryAlbum,
  upsertGalleryItem,
} from "@/lib/data/store";
import { slugify } from "@/lib/slug";
import type { GalleryAlbum, GalleryItem } from "@/lib/types";
import { adminRedirectPath } from "@/lib/urls";

function optionalLink(value: string, label: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.toString();
  } catch {
    /* fall through */
  }
  throw new Error(`The ${label} must be a full web address starting with https://`);
}

async function uniqueAlbumSlug(title: string, id: string) {
  const taken = new Set((await listGalleryAlbums()).filter((album) => album.id !== id).map((album) => album.slug));
  const base = slugify(title);
  let slug = base;
  for (let n = 2; taken.has(slug); n += 1) slug = `${base}-${n}`;
  return slug;
}

async function requireAlbum(id: string) {
  const album = await getGalleryAlbumById(id);
  if (!album) throw new Error("This album no longer exists.");
  return album;
}

/** Step 1: create the album or update its details. A new album starts as a draft. */
export async function saveAlbumDetails(_prev: ContentActionState, formData: FormData): Promise<ContentActionState> {
  await requireAdmin();
  try {
    const existingId = text(formData, "id");
    const existing = existingId ? await requireAlbum(existingId) : null;
    const title = text(formData, "title");
    if (title.length < 2) throw new Error("Give the album a name, for example “Faculty Week 2026”.");
    const takenAt = text(formData, "takenAt");
    if (takenAt && !/^\d{4}-\d{2}-\d{2}$/.test(takenAt)) throw new Error("Pick the date from the calendar.");
    const id = existing?.id ?? newId();

    const album: GalleryAlbum = {
      id,
      slug: existing?.slug ?? (await uniqueAlbumSlug(title, id)),
      title,
      description: text(formData, "description") || undefined,
      takenAt: takenAt || undefined,
      coverId: existing?.coverId,
      driveUrl: optionalLink(text(formData, "driveUrl"), "Google Drive link"),
      videoUrl: optionalLink(text(formData, "videoUrl"), "video link"),
      status: existing?.status ?? "draft",
      ...stamp(existing ?? undefined),
    };
    await upsertGalleryAlbum(album);
    await recordActivity(`${existing ? "Updated" : "Created"} album: ${album.title}`, "gallery");
    updateTag("gallery");
    redirect(adminRedirectPath(existing ? `/admin/gallery/${id}?saved=1` : `/admin/gallery/${id}?created=1#photos`));
  } catch (error) {
    return fail(error, "Could not save this album.");
  }
}

/** Step 2: record photos the browser has just uploaded. Returns an error message, or null. */
export async function addAlbumPhotos(albumId: string, srcs: string[]): Promise<string | null> {
  await requireAdmin();
  try {
    const album = await requireAlbum(albumId);
    const clean = srcs.filter((src) => /^https?:\/\//.test(src) || src.startsWith("/")).slice(0, 50);
    if (!clean.length) return null;
    const existing = await listAlbumPhotos(albumId);
    let order = existing.reduce((max, item) => Math.max(max, item.order ?? 0), -1) + 1;
    const now = new Date().toISOString();
    const items: GalleryItem[] = clean.map((src) => ({
      id: newId(),
      albumId,
      title: "",
      order: order++,
      kind: "image",
      source: { type: "upload", src },
      status: "published",
      createdAt: now,
    }));
    await insertGalleryItems(items);
    if (!album.coverId || !existing.some((item) => item.id === album.coverId)) {
      await upsertGalleryAlbum({ ...album, coverId: items[0].id, updatedAt: now });
    }
    await recordActivity(`Added ${items.length} photo${items.length === 1 ? "" : "s"} to ${album.title}`, "gallery");
    updateTag("gallery");
    return null;
  } catch (error) {
    return error instanceof Error ? error.message : "Could not add these photos.";
  }
}

export async function setAlbumCover(albumId: string, photoId: string) {
  await requireAdmin();
  const album = await requireAlbum(albumId);
  await upsertGalleryAlbum({ ...album, coverId: photoId, updatedAt: new Date().toISOString() });
  updateTag("gallery");
}

export async function savePhotoCaption(photoId: string, caption: string) {
  await requireAdmin();
  const photo = await getGalleryItemById(photoId);
  if (!photo) return;
  await upsertGalleryItem({ ...photo, title: caption.replace(/\s+/g, " ").trim().slice(0, 140) });
  updateTag("gallery");
}

/** Swap a photo with its neighbour: direction -1 moves it earlier, 1 later. */
export async function movePhoto(albumId: string, photoId: string, direction: -1 | 1) {
  await requireAdmin();
  const photos = await listAlbumPhotos(albumId);
  const index = photos.findIndex((item) => item.id === photoId);
  const other = photos[index + direction];
  if (index < 0 || !other) return;
  const current = photos[index];
  await upsertGalleryItem({ ...current, order: other.order ?? index + direction });
  await upsertGalleryItem({ ...other, order: current.order ?? index });
  updateTag("gallery");
}

export async function deletePhoto(albumId: string, photoId: string) {
  await requireAdmin();
  const album = await requireAlbum(albumId);
  await deleteGalleryItemById(photoId);
  if (album.coverId === photoId) {
    const next = (await listAlbumPhotos(albumId))[0];
    await upsertGalleryAlbum({ ...album, coverId: next?.id, updatedAt: new Date().toISOString() });
  }
  await recordActivity(`Removed a photo from ${album.title}`, "gallery");
  updateTag("gallery");
}

/** Step 3: show or hide the album on the public gallery. */
export async function setAlbumPublished(albumId: string, publish: boolean) {
  await requireAdmin();
  const album = await requireAlbum(albumId);
  if (publish) {
    const photos = await listAlbumPhotos(albumId);
    if (!photos.length && !album.driveUrl && !album.videoUrl) {
      throw new Error("Add at least one photo, or a Google Drive or video link, before publishing.");
    }
  }
  await upsertGalleryAlbum({ ...album, status: publish ? "published" : "draft", updatedAt: new Date().toISOString() });
  await recordActivity(`${publish ? "Published" : "Unpublished"} album: ${album.title}`, "gallery");
  updateTag("gallery");
}

export async function deleteAlbum(albumId: string) {
  await requireAdmin();
  const album = await requireAlbum(albumId);
  await deleteGalleryAlbumById(albumId);
  await recordActivity(`Deleted album: ${album.title}`, "gallery");
  updateTag("gallery");
  redirect(adminRedirectPath("/admin/gallery"));
}
