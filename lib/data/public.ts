import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import {
  countNewsCommentsBySlug,
  getSettingsRecord,
  listAnnouncements,
  listAssociations,
  listBlogPosts,
  listEvents,
  listExecutives,
  listGalleryItems,
  listInfoPages,
  listNewsComments,
  listPastQuestions,
  listSponsors,
} from "@/lib/data/store";
import type { Status } from "@/lib/types";

const isPublished = <T extends { status: Status }>(item: T) => item.status === "published";
const newestFirst = (a: { publishedAt: string }, b: { publishedAt: string }) =>
  b.publishedAt.localeCompare(a.publishedAt);

export async function getSettings() {
  "use cache";
  cacheTag("settings");
  return getSettingsRecord();
}

export async function getAnnouncements() {
  "use cache";
  cacheTag("announcements");
  return (await listAnnouncements()).filter(isPublished).sort(newestFirst);
}

export async function getAnnouncement(slug: string) {
  return (await getAnnouncements()).find((item) => item.slug === slug) ?? null;
}

export async function getNewsComments(slug: string) {
  "use cache";
  cacheTag("comments");
  cacheTag(`comments:${slug}`);
  return listNewsComments(slug);
}

export async function getNewsCommentCounts() {
  "use cache";
  cacheTag("comments");
  return countNewsCommentsBySlug();
}

export async function getBlogPosts() {
  "use cache";
  cacheTag("blog");
  return (await listBlogPosts()).filter(isPublished).sort(newestFirst);
}

export async function getBlogPost(slug: string) {
  return (await getBlogPosts()).find((post) => post.slug === slug) ?? null;
}

export async function getEvents() {
  "use cache";
  cacheTag("events");
  cacheLife("hours");

  const now = new Date().toISOString();
  const published = (await listEvents()).filter(isPublished);
  const when = (event: (typeof published)[number]) => event.endsAt ?? event.startsAt;
  return {
    upcoming: published
      .filter((event) => !when(event) || when(event)! >= now)
      .sort((a, b) => {
        if (a.startsAt && b.startsAt) return a.startsAt.localeCompare(b.startsAt);
        if (a.startsAt) return -1;
        if (b.startsAt) return 1;
        return 0;
      }),
    past: published
      .filter((event) => Boolean(when(event) && when(event)! < now))
      .sort((a, b) => (b.startsAt ?? "").localeCompare(a.startsAt ?? "")),
  };
}

export async function getEvent(slug: string) {
  const { upcoming, past } = await getEvents();
  return [...upcoming, ...past].find((event) => event.slug === slug) ?? null;
}

export async function getExecutives() {
  "use cache";
  cacheTag("leadership");
  return listExecutives();
}

export async function getAssociations() {
  "use cache";
  cacheTag("associations");
  return listAssociations();
}

export async function getGalleryItems() {
  "use cache";
  cacheTag("gallery");
  return (await listGalleryItems()).filter(isPublished);
}

export async function getSponsors() {
  "use cache";
  cacheTag("sponsors");
  return (await listSponsors()).filter(isPublished);
}

export async function getPastQuestions() {
  "use cache";
  cacheTag("past-questions");
  return (await listPastQuestions())
    .filter(isPublished)
    .sort((a, b) => a.level - b.level || a.courseCode.localeCompare(b.courseCode));
}

export async function getInfoPage(slug: "about" | "constitution") {
  "use cache";
  cacheTag(`page:${slug}`);
  return (await listInfoPages()).find((page) => page.slug === slug) ?? null;
}
