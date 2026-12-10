"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import {
  fail,
  intentOf,
  newId,
  stamp,
  statusOf,
  text,
  type ContentActionState,
} from "@/app/admin/form-helpers";
import { requireAdmin } from "@/lib/auth";
import { fromDatetimeLocal } from "@/lib/datetime";
import {
  deleteAnnouncementById,
  deleteBlogPostById,
  deleteEventById,
  getAnnouncementById,
  getBlogPostById,
  getEventById,
  recordActivity,
  upsertAnnouncement,
  upsertBlogPost,
  upsertEvent,
} from "@/lib/data/store";
import { slugify } from "@/lib/slug";
import { adminRedirectPath } from "@/lib/urls";
import type { Announcement, BlogPost, MsaEvent } from "@/lib/types";

export type { ContentActionState };

function publishedAt(form: FormData, intent: ReturnType<typeof intentOf>, fallback?: string) {
  return (
    fromDatetimeLocal(text(form, "publishedAt")) ??
    (intent === "publish" ? new Date().toISOString() : fallback) ??
    new Date().toISOString()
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

function requirePublishedFields(intent: ReturnType<typeof intentOf>, fields: Record<string, string>) {
  if (intent !== "publish") return;
  for (const [label, value] of Object.entries(fields)) {
    if (!value) throw new Error(`Add ${label} before publishing.`);
  }
}

function itemSlug(form: FormData, title: string) {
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
      slug: itemSlug(formData, title),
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
    await recordActivity(`${intent === "publish" ? "Published" : "Saved"} news: ${item.title}`, "news");
    updateTag("announcements");
    redirect(adminRedirectPath(`/admin/news/${item.id}?saved=1`));
  } catch (error) {
    return fail(error, "Could not save this announcement.");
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

    const item: BlogPost = {
      id,
      slug: itemSlug(formData, title),
      status: statusOf(intent),
      title,
      excerpt,
      body,
      author,
      coverImage: text(formData, "imageSrc") || undefined,
      publishedAt: publishedAt(formData, intent, existing?.publishedAt),
      ...stamp(existing ?? undefined),
    };

    await upsertBlogPost(item);
    await recordActivity(`${intent === "publish" ? "Published" : "Saved"} blog: ${item.title}`, "blog");
    updateTag("blog");
    redirect(adminRedirectPath(`/admin/blog/${item.id}?saved=1`));
  } catch (error) {
    return fail(error, "Could not save this post.");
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
      slug: itemSlug(formData, title),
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
    await recordActivity(`${intent === "publish" ? "Published" : "Saved"} event: ${item.title}`, "events");
    updateTag("events");
    redirect(adminRedirectPath(`/admin/events/${item.id}?saved=1`));
  } catch (error) {
    return fail(error, "Could not save this event.");
  }
}

export async function deleteAnnouncement(id: string) {
  await requireAdmin();
  await deleteAnnouncementById(id);
  await recordActivity("Deleted a news item", "news");
  updateTag("announcements");
  redirect(adminRedirectPath("/admin/news"));
}

export async function deleteBlogPost(id: string) {
  await requireAdmin();
  await deleteBlogPostById(id);
  await recordActivity("Deleted a blog post", "blog");
  updateTag("blog");
  redirect(adminRedirectPath("/admin/blog"));
}

export async function deleteEvent(id: string) {
  await requireAdmin();
  await deleteEventById(id);
  await recordActivity("Deleted an event", "events");
  updateTag("events");
  redirect(adminRedirectPath("/admin/events"));
}
