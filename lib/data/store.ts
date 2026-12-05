import "server-only";
import type { Document } from "mongodb";
import { getDb, isMongoConfigured } from "@/integrations/mongodb/client";
import * as source from "@/lib/placeholders";
import type { Announcement, BlogPost, MsaEvent, NewsComment } from "@/lib/types";

export { isMongoConfigured as isContentStoreWritable };

const COLLECTIONS = {
  announcements: "announcements",
  blogPosts: "blogPosts",
  events: "events",
} as const;

const COMMENTS = "newsComments";

type CollectionName = (typeof COLLECTIONS)[keyof typeof COLLECTIONS];

let ready: Promise<void> | null = null;

function asItem<T>(doc: Document): T {
  const copy = { ...doc };
  delete copy._id;
  return copy as T;
}

async function ensureReady() {
  if (!isMongoConfigured()) return;
  if (!ready) {
    ready = prepareStore().catch((error) => {
      ready = null;
      throw error;
    });
  }
  await ready;
}

async function prepareStore() {
  const db = await getDb();
  await Promise.all(
    Object.values(COLLECTIONS).map(async (name) => {
      const col = db.collection(name);
      await col.createIndexes([
        { key: { id: 1 }, unique: true },
        { key: { slug: 1 }, unique: true },
      ]);
    }),
  );
  await seedIfEmpty(COLLECTIONS.announcements, source.announcements);
  await seedIfEmpty(COLLECTIONS.blogPosts, source.blogPosts);
  await seedIfEmpty(COLLECTIONS.events, source.events);
  await db.collection(COMMENTS).createIndexes([
    { key: { id: 1 }, unique: true },
    { key: { slug: 1, createdAt: 1 } },
  ]);
}

async function seedIfEmpty(name: CollectionName, items: object[]) {
  const col = (await getDb()).collection(name);
  if ((await col.estimatedDocumentCount()) > 0 || items.length === 0) return;
  try {
    await col.insertMany(items as Document[], { ordered: false });
  } catch (error) {
    const code = typeof error === "object" && error && "code" in error ? error.code : null;
    if (code !== 11000) throw error;
  }
}

async function listAll<T>(name: CollectionName, fallback: T[]): Promise<T[]> {
  if (!isMongoConfigured()) return fallback;
  await ensureReady();
  const docs = await (await getDb()).collection(name).find().toArray();
  return docs.map((doc) => asItem<T>(doc));
}

async function findById<T>(name: CollectionName, id: string): Promise<T | null> {
  if (!isMongoConfigured()) return null;
  await ensureReady();
  const doc = await (await getDb()).collection(name).findOne({ id });
  return doc ? asItem<T>(doc) : null;
}

async function upsert<T extends { id: string; slug: string }>(
  name: CollectionName,
  item: T,
  label: string,
) {
  if (!isMongoConfigured()) {
    throw new Error("Database is not connected. Set MONGODB_URI to save changes.");
  }
  await ensureReady();
  const col = (await getDb()).collection(name);
  const clash = await col.findOne({ slug: item.slug, id: { $ne: item.id } });
  if (clash) {
    throw new Error(`That URL slug is already used by another ${label}.`);
  }
  await col.replaceOne({ id: item.id }, { ...item } as Document, { upsert: true });
}

async function remove(name: CollectionName, id: string) {
  if (!isMongoConfigured()) {
    throw new Error("Database is not connected. Set MONGODB_URI to save changes.");
  }
  await ensureReady();
  await (await getDb()).collection(name).deleteOne({ id });
}

export async function listAnnouncements() {
  const items = await listAll<Announcement>(COLLECTIONS.announcements, source.announcements);
  return [...items].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function listBlogPosts() {
  const items = await listAll<BlogPost>(COLLECTIONS.blogPosts, source.blogPosts);
  return [...items].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function listEvents() {
  const items = await listAll<MsaEvent>(COLLECTIONS.events, source.events);
  return [...items].sort(
    (a, b) => (b.startsAt ?? "").localeCompare(a.startsAt ?? "") || b.updatedAt.localeCompare(a.updatedAt),
  );
}

export async function getAnnouncementById(id: string) {
  if (!isMongoConfigured()) {
    return source.announcements.find((item) => item.id === id) ?? null;
  }
  return findById<Announcement>(COLLECTIONS.announcements, id);
}

export async function getBlogPostById(id: string) {
  if (!isMongoConfigured()) {
    return source.blogPosts.find((item) => item.id === id) ?? null;
  }
  return findById<BlogPost>(COLLECTIONS.blogPosts, id);
}

export async function getEventById(id: string) {
  if (!isMongoConfigured()) {
    return source.events.find((item) => item.id === id) ?? null;
  }
  return findById<MsaEvent>(COLLECTIONS.events, id);
}

export async function upsertAnnouncement(item: Announcement) {
  await upsert(COLLECTIONS.announcements, item, "announcement");
}

export async function upsertBlogPost(item: BlogPost) {
  await upsert(COLLECTIONS.blogPosts, item, "blog post");
}

export async function upsertEvent(item: MsaEvent) {
  await upsert(COLLECTIONS.events, item, "event");
}

export async function deleteAnnouncementById(id: string) {
  await remove(COLLECTIONS.announcements, id);
}

export async function deleteBlogPostById(id: string) {
  await remove(COLLECTIONS.blogPosts, id);
}

export async function deleteEventById(id: string) {
  await remove(COLLECTIONS.events, id);
}

export async function listNewsComments(slug: string) {
  if (!isMongoConfigured()) return [];
  await ensureReady();
  const docs = await (await getDb())
    .collection(COMMENTS)
    .find({ slug })
    .sort({ createdAt: 1 })
    .toArray();
  return docs.map((doc) => asItem<NewsComment>(doc));
}

export async function countNewsCommentsBySlug() {
  if (!isMongoConfigured()) return {} as Record<string, number>;
  await ensureReady();
  const groups = await (await getDb())
    .collection(COMMENTS)
    .aggregate<{ _id: string; count: number }>([{ $group: { _id: "$slug", count: { $sum: 1 } } }])
    .toArray();
  return Object.fromEntries(groups.map((group) => [group._id, group.count]));
}

export async function insertNewsComment(comment: NewsComment) {
  if (!isMongoConfigured()) {
    throw new Error("Comments cannot be saved until the database is connected.");
  }
  await ensureReady();
  await (await getDb()).collection(COMMENTS).insertOne({ ...comment });
}
