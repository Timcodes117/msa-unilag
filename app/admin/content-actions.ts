"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { fromDatetimeLocal } from "@/lib/datetime";
import {
  deleteAnnouncementById,
  deleteBlogPostById,
  deleteEventById,
  getAnnouncementById,
  getBlogPostById,
  getEventById,
  upsertAnnouncement,
  upsertBlogPost,
  upsertEvent,
} from "@/lib/data/store";
import { slugify } from "@/lib/slug";
import type { Announcement, BlogPost, MsaEvent, Status } from "@/lib/types";

export type ContentActionState = { error: string | null };

type Intent = "draft" | "publish" | "unpublish";

function text(form: FormData, name: string) {
  return String(form.get(name) ?? "").trim();
}

function intentOf(form: FormData): Intent {
  const value = text(form, "intent");
  if (value === "publish" || value === "unpublish" || value === "draft") return value;
  return "draft";
}

function statusOf(intent: Intent): Status {
  return intent === "publish" ? "published" : "draft";
}

function newId() {
  return crypto.randomUUID();
}

function stamp(existing?: { createdAt: string }) {
  const now = new Date().toISOString();
  return {
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
}

function publishedAt(form: FormData, intent: Intent, fallback?: string) {
  return fromDatetimeLocal(text(form, "publishedAt")) ?? (intent === "publish" ? new Date().toISOString() : fallback) ?? new Date().toISOString();
}

function isNextControlFlow(error: unknown) {
  return Boolean(
    error &&
      typeof error === "object" &&
      "digest" in error &&
      typeof error.digest === "string" &&
      error.digest.startsWith("NEXT_"),
  );
}

function imageFrom(form: FormData, className?: string) {
  const src = text(form, "imageSrc");
  if (!src) return undefined;
  return {
    src,
    alt: text(form, "imageAlt") || "MSA image",
    ...(className ? { className } : {}),
  };
}

function linksFrom(form: FormData) {
  const labels = form.getAll("linkLabel").map((value) => String(value).trim());
  const hrefs = form.getAll("linkHref").map((value) => String(value).trim());
  const links = labels
    .map((label, index) => ({ label, href: hrefs[index] ?? "" }))
    .filter((link) => link.label && link.href);
  return links.length ? links : undefined;
}

function requireTitle(title: string) {
  if (!title) throw new Error("Add a title before saving.");
}

function requirePublishedFields(intent: Intent, fields: Record<string, string>) {
  if (intent !== "publish") return;
  for (const [label, value] of Object.entries(fields)) {
    if (!value) throw new Error(`Add ${label} before publishing.`);
  }
}

function slugFrom(form: FormData, title: string) {
  return slugify(text(form, "slug") || title);
}

export async function saveAnnouncement(
  _prev: ContentActionState,
  formData: FormData,
): Promise<ContentActionState> {
  await requireAdmin();
  try {
    const intent = intentOf(formData);
    const id = text(formData, "id") || newId();
    const existing = text(formData, "id") ? await getAnnouncementById(id) : null;
    const title = text(formData, "title");
    requireTitle(title);
    const summary = text(formData, "summary");
    const body = text(formData, "body");
    requirePublishedFields(intent, { "a summary": summary, "a body": body });

    const item: Announcement = {
      id,
      slug: slugFrom(formData, title),
      status: statusOf(intent),
      title,
      summary,
      body,
      publishedAt: publishedAt(formData, intent, existing?.publishedAt),
      pinned: formData.get("pinned") === "on",
      image: imageFrom(formData, existing?.image?.className),
      links: linksFrom(formData),
      ...stamp(existing ?? undefined),
    };

    await upsertAnnouncement(item);
    updateTag("announcements");
    redirect(`/admin/news/${item.id}?saved=1`);
  } catch (error) {
    if (isNextControlFlow(error)) throw error;
    return { error: error instanceof Error ? error.message : "Could not save this announcement." };
  }
}

export async function saveBlogPost(
  _prev: ContentActionState,
  formData: FormData,
): Promise<ContentActionState> {
  await requireAdmin();
  try {
    const intent = intentOf(formData);
    const id = text(formData, "id") || newId();
    const existing = text(formData, "id") ? await getBlogPostById(id) : null;
    const title = text(formData, "title");
    requireTitle(title);
    const excerpt = text(formData, "excerpt");
    const body = text(formData, "body");
    const author = text(formData, "author");
    if (intent === "publish" && (!excerpt || !body || !author)) {
      throw new Error("Add an excerpt, author and body before publishing.");
    }

    const coverImage = text(formData, "imageSrc") || undefined;
    const item: BlogPost = {
      id,
      slug: slugFrom(formData, title),
      status: statusOf(intent),
      title,
      excerpt,
      body,
      author,
      coverImage,
      publishedAt: publishedAt(formData, intent, existing?.publishedAt),
      ...stamp(existing ?? undefined),
    };

    await upsertBlogPost(item);
    updateTag("blog");
    redirect(`/admin/blog/${item.id}?saved=1`);
  } catch (error) {
    if (isNextControlFlow(error)) throw error;
    return { error: error instanceof Error ? error.message : "Could not save this post." };
  }
}

export async function saveEvent(
  _prev: ContentActionState,
  formData: FormData,
): Promise<ContentActionState> {
  await requireAdmin();
  try {
    const intent = intentOf(formData);
    const id = text(formData, "id") || newId();
    const existing = text(formData, "id") ? await getEventById(id) : null;
    const title = text(formData, "title");
    requireTitle(title);
    const summary = text(formData, "summary");
    const body = text(formData, "body");
    if (intent === "publish" && (!summary || !body)) {
      throw new Error("Add a summary and body before publishing.");
    }

    const item: MsaEvent = {
      id,
      slug: slugFrom(formData, title),
      status: statusOf(intent),
      title,
      summary,
      body,
      startsAt: fromDatetimeLocal(text(formData, "startsAt")),
      endsAt: fromDatetimeLocal(text(formData, "endsAt")),
      location: text(formData, "location") || undefined,
      image: imageFrom(formData, existing?.image?.className),
      ...stamp(existing ?? undefined),
    };

    await upsertEvent(item);
    updateTag("events");
    redirect(`/admin/events/${item.id}?saved=1`);
  } catch (error) {
    if (isNextControlFlow(error)) throw error;
    return { error: error instanceof Error ? error.message : "Could not save this event." };
  }
}

export async function deleteAnnouncement(id: string) {
  await requireAdmin();
  await deleteAnnouncementById(id);
  updateTag("announcements");
  redirect("/admin/news");
}

export async function deleteBlogPost(id: string) {
  await requireAdmin();
  await deleteBlogPostById(id);
  updateTag("blog");
  redirect("/admin/blog");
}

export async function deleteEvent(id: string) {
  await requireAdmin();
  await deleteEventById(id);
  updateTag("events");
  redirect("/admin/events");
}
