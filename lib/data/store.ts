import "server-only";
import type { Document } from "mongodb";
import { getDb, isMongoConfigured } from "@/integrations/mongodb/client";
import * as source from "@/lib/data/seed";
import { slugify } from "@/lib/slug";
import type {
  ActivityEntry,
  AdminAccount,
  Announcement,
  Association,
  BlogPost,
  Executive,
  GalleryAlbum,
  GalleryItem,
  InfoPage,
  MsaEvent,
  NewsComment,
  PastQuestion,
  SiteSettings,
  Sponsor,
  AcademicResource,
} from "@/lib/types";

export { isMongoConfigured as isContentStoreWritable };

const SLUG_COLLECTIONS = {
  announcements: "announcements",
  blogPosts: "blogPosts",
  events: "events",
  associations: "associations",
  galleryAlbums: "galleryAlbums",
} as const;

const ID_COLLECTIONS = {
  executives: "executives",
  galleryItems: "galleryItems",
  sponsors: "sponsors",
  pastQuestions: "pastQuestions",
  academicResources: "academicResources",
  adminAccounts: "adminAccounts",
} as const;

const SETTINGS = "settings";
const PAGES = "infoPages";
const COMMENTS = "newsComments";
const ACTIVITY = "activity";
const MIGRATIONS = "migrations";
const SIGN_IN_CODES = "adminSignInCodes";
const SIGN_IN_LOG = "adminSignInLog";
const LIKES = "newsLikes";
const LIKE_LOG = "newsLikeLog";
const SETTINGS_ID = "site";

type SlugCollection = (typeof SLUG_COLLECTIONS)[keyof typeof SLUG_COLLECTIONS];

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

async function seedIfEmpty(name: string, items: object[]) {
  const col = (await getDb()).collection(name);
  if ((await col.estimatedDocumentCount()) > 0 || items.length === 0) return;
  try {
    await col.insertMany(items as Document[], { ordered: false });
  } catch (error) {
    const code = typeof error === "object" && error && "code" in error ? error.code : null;
    if (code !== 11000) throw error;
  }
}

/*
 * Demo rows that earlier builds seeded into Atlas. They are removed only while they are
 * still exactly as seeded: an id an administrator has since edited (new updatedAt, an
 * attached file, a real photo) is left alone.
 */
const SEEDED_AT = "2026-10-01T09:00:00.000Z";
const RETIRED_DEMO_ROWS: { collection: string; filter: Document }[] = [
  {
    collection: SLUG_COLLECTIONS.announcements,
    filter: { id: { $in: ["ann-1", "ann-2", "ann-3", "ann-4", "ann-5"] }, updatedAt: SEEDED_AT },
  },
  {
    collection: SLUG_COLLECTIONS.blogPosts,
    filter: { id: { $in: ["post-1", "post-2", "post-3"] }, updatedAt: SEEDED_AT },
  },
  {
    collection: SLUG_COLLECTIONS.events,
    filter: { id: { $in: ["event-1", "event-2", "event-3", "event-4", "event-5"] }, updatedAt: SEEDED_AT },
  },
  {
    collection: ID_COLLECTIONS.galleryItems,
    filter: { id: { $in: ["photo-1", "photo-2", "photo-3", "photo-4", "photo-5", "photo-6", "photo-9"] }, source: null },
  },
  {
    collection: ID_COLLECTIONS.pastQuestions,
    filter: {
      id: { $in: Array.from({ length: 12 }, (_, index) => `pq-${index + 1}`) },
      fileUrl: { $in: [null, ""] },
    },
  },
];

async function removeRetiredDemoRows() {
  const db = await getDb();
  await Promise.all(RETIRED_DEMO_ROWS.map(({ collection, filter }) => db.collection(collection).deleteMany(filter)));
}

/*
 * Before albums, every gallery item stood alone with a free-text album name, and Drive
 * links were items of their own. On the first run with albums, group the photos into
 * albums by that name, and turn each Drive item into an album that links out.
 */
/** Runs a data change once per database, recorded in a migrations collection, so admin edits made afterwards stick. */
async function runOnce(id: string, change: () => Promise<void>) {
  const migrations = (await getDb()).collection(MIGRATIONS);
  if (await migrations.findOne({ id })) return;
  await change();
  await migrations.insertOne({ id, at: new Date().toISOString() });
}

/**
 * The first drive was seeded as ERHRM's but is MSA's faculty-wide drive, and NUASA's Resource Bank
 * arrived after seeding. Rows an admin has already changed are left alone.
 */
async function updateAcademicResourcesDecember2026() {
  await runOnce("2026-12-academic-resources-general-and-nuasa", async () => {
    const col = (await getDb()).collection(ID_COLLECTIONS.academicResources);
    const general = source.academicResources.find((item) => item.id === "resources-erhrm-all");
    if (general) {
      await col.updateOne(
        { id: general.id, association: "erhrmsa", title: "Academic Resources Drive" },
        { $unset: { association: "" }, $set: { title: general.title, description: general.description } },
      );
    }
    const nuasa = source.academicResources.find((item) => item.id === "resources-nuasa");
    if (nuasa && !(await col.findOne({ id: nuasa.id }))) await col.insertOne({ ...nuasa });
  });
}

/** The folders that the one faculty drive replaces, as they were seeded. */
const OLD_RESOURCE_URLS: Record<string, string> = {
  "resources-erhrm-all": "https://drive.google.com/drive/folders/1i1HrhOcMpivQyT4rSLlwyKGkll4NGE7r",
  "resources-100": "https://drive.google.com/drive/folders/1xEC57kJrA2y-jGAD8YkxgDk3kt0vZa-Y",
  "resources-200-first": "https://drive.google.com/drive/folders/11bTMElEpV5v5EQFc8p1Es_l2J6pgpUYt",
  "resources-200-second": "https://drive.google.com/drive/folders/1gXqNxDPdhxnH-yt0Z5LLINgFugrSoKWP",
  "resources-400-first": "https://drive.google.com/drive/folders/1X2jRbOntWeUvYk-g900zHVukML2JxKZ4",
  "resources-400-second": "https://drive.google.com/drive/folders/1guI6AHobIJkGhQ4sbxCUKNdWg20jY7bo",
  "resources-400-other": "https://drive.google.com/drive/folders/1W0Pqv_rIbYimQVMchpkBIfuzGILDQH2y",
};

/**
 * All materials now live in one faculty drive, sorted by year, department, then materials and past
 * questions. Points the faculty card at it, drops the old ERHRM folders it replaces, and adds a
 * materials and a past-questions link per department and year. Rows an admin has changed are left alone.
 */
async function moveAcademicResourcesToFacultyDrive() {
  await runOnce("2026-12-academic-resources-faculty-drive", async () => {
    const col = (await getDb()).collection(ID_COLLECTIONS.academicResources);
    for (const [id, url] of Object.entries(OLD_RESOURCE_URLS)) {
      const seeded = source.academicResources.find((item) => item.id === id);
      if (seeded) {
        await col.updateOne({ id, url }, { $set: { url: seeded.url, title: seeded.title, description: seeded.description } });
      } else {
        await col.deleteOne({ id, url });
      }
    }
    for (const item of source.academicResources.filter((resource) => resource.id.startsWith("drive-"))) {
      if (!(await col.findOne({ id: item.id }))) await col.insertOne({ ...item });
    }
  });
}

/**
 * The site's first build seeded the faculty card as "resources-all", an id the update above does not
 * know, so live data kept pointing it at the old drive (now BSA's). Leaves it alone if an admin changed its link,
 * and adds the old drive as BSA's department card.
 */
async function pointFirstFacultyCardAtFacultyDrive() {
  await runOnce("2026-12-academic-resources-first-card-and-bsa", async () => {
    const col = (await getDb()).collection(ID_COLLECTIONS.academicResources);
    const general = source.academicResources.find((item) => item.id === "resources-erhrm-all");
    if (general) {
      await col.updateOne(
        { id: "resources-all", url: OLD_RESOURCE_URLS["resources-erhrm-all"] },
        { $set: { url: general.url, title: general.title, description: general.description } },
      );
    }
    // That old drive is BSA's own, so it becomes BSA's department card.
    const bsa = source.academicResources.find((item) => item.id === "resources-bsa");
    if (bsa && !(await col.findOne({ id: bsa.id }))) await col.insertOne({ ...bsa });
  });
}

/**
 * Levels (and missing departments) for the executives, as the president listed them in December 2026.
 * Only fills fields that are still empty, so anything an admin has already set is kept.
 */
async function fillExecutiveLevelsDecember2026() {
  await runOnce("2026-12-executive-levels", async () => {
    const col = (await getDb()).collection(ID_COLLECTIONS.executives);
    for (const exec of source.executives) {
      if (exec.levelOverride) {
        await col.updateOne(
          { id: exec.id, levelOverride: { $in: [null, 0] }, admissionSession: { $in: [null, ""] } },
          { $set: { levelOverride: exec.levelOverride } },
        );
      }
      if (exec.department) {
        await col.updateOne({ id: exec.id, department: { $in: [null, ""] } }, { $set: { department: exec.department } });
      }
    }
  });
}

/** FINSA's year folders joined the faculty drive in December 2026. Adds only those, so a link an admin deleted stays deleted. */
async function addNewFacultyDriveFolders() {
  await runOnce("2026-12-academic-resources-finsa", async () => {
    const col = (await getDb()).collection(ID_COLLECTIONS.academicResources);
    for (const item of source.academicResources.filter((resource) => /^drive-\d+-finsa-/.test(resource.id))) {
      if (!(await col.findOne({ id: item.id }))) await col.insertOne({ ...item });
    }
  });
}

async function moveGalleryIntoAlbums() {
  const db = await getDb();
  const albumsCol = db.collection(SLUG_COLLECTIONS.galleryAlbums);
  if ((await albumsCol.estimatedDocumentCount()) > 0) return;
  const itemsCol = db.collection(ID_COLLECTIONS.galleryItems);
  const items = (await itemsCol.find({ albumId: { $exists: false } }).toArray()).map((doc) => asItem<GalleryItem>(doc));
  if (!items.length) return;

  const now = new Date().toISOString();
  const usedSlugs = new Set<string>();
  const uniqueSlug = (title: string) => {
    const base = slugify(title);
    let slug = base;
    for (let n = 2; usedSlugs.has(slug); n += 1) slug = `${base}-${n}`;
    usedSlugs.add(slug);
    return slug;
  };
  const albums = new Map<string, GalleryAlbum>();
  let order = 0;

  for (const item of items) {
    if (item.source?.type === "drive") {
      const album: GalleryAlbum = {
        id: crypto.randomUUID(),
        slug: uniqueSlug(item.title),
        title: item.title,
        ...(item.kind === "video" ? { videoUrl: item.source.url } : { driveUrl: item.source.url }),
        status: item.status,
        createdAt: now,
        updatedAt: now,
      };
      await albumsCol.insertOne({ ...album });
      await itemsCol.deleteOne({ id: item.id });
      continue;
    }
    const name = item.album?.trim() || "Photos";
    let album = albums.get(name.toLowerCase());
    if (!album) {
      album = { id: crypto.randomUUID(), slug: uniqueSlug(name), title: name, status: "draft", createdAt: now, updatedAt: now };
      albums.set(name.toLowerCase(), album);
    }
    if (item.status === "published" && item.source) album.status = "published";
    if (!album.coverId && item.source) album.coverId = item.id;
    await itemsCol.updateOne({ id: item.id }, { $set: { albumId: album.id, order: order++ } });
  }
  if (albums.size) await albumsCol.insertMany([...albums.values()].map((album) => ({ ...album })));
}

type IndexSpec = { key: Record<string, 1 | -1>; unique?: boolean };

/** One index per call: some MongoDB-compatible databases fail when several existing indexes are re-requested together. */
async function ensureIndexes(name: string, specs: IndexSpec[]) {
  const col = (await getDb()).collection(name);
  for (const { key, ...options } of specs) await col.createIndex(key, options);
}

async function prepareStore() {
  const db = await getDb();

  // One at a time: runs once per server start, and some MongoDB-compatible databases fail on parallel index builds.
  for (const name of Object.values(SLUG_COLLECTIONS)) {
    await ensureIndexes(name, [
      { key: { id: 1 }, unique: true },
      { key: { slug: 1 }, unique: true },
    ]);
  }
  for (const name of Object.values(ID_COLLECTIONS)) {
    await ensureIndexes(
      name,
      name === ID_COLLECTIONS.adminAccounts
        ? [
            { key: { id: 1 }, unique: true },
            { key: { email: 1 }, unique: true },
          ]
        : [{ key: { id: 1 }, unique: true }],
    );
  }
  await ensureIndexes(ID_COLLECTIONS.galleryItems, [{ key: { albumId: 1, order: 1 } }]);
  await ensureIndexes(PAGES, [{ key: { slug: 1 }, unique: true }]);
  await ensureIndexes(SETTINGS, [{ key: { id: 1 }, unique: true }]);
  await ensureIndexes(COMMENTS, [
    { key: { id: 1 }, unique: true },
    { key: { slug: 1, createdAt: 1 } },
    { key: { parentId: 1 } },
  ]);
  await ensureIndexes(ACTIVITY, [{ key: { at: -1 } }, { key: { id: 1 }, unique: true }]);
  // One like per browser per notice.
  await ensureIndexes(LIKES, [{ key: { slug: 1, visitor: 1 }, unique: true }, { key: { slug: 1 } }]);
  await ensureIndexes(LIKE_LOG, [{ key: { source: 1, at: -1 } }]);
  await ensureIndexes(SIGN_IN_CODES, [{ key: { email: 1, createdAt: -1 } }]);
  await ensureIndexes(SIGN_IN_LOG, [{ key: { email: 1, at: -1 } }, { key: { at: -1 } }]);
  // Old codes and log entries are also cleared on each request; these let Atlas tidy up on its own.
  try {
    await db.collection(SIGN_IN_CODES).createIndex({ expiresAt: 1 }, { expireAfterSeconds: 60 * 60 });
    await db.collection(SIGN_IN_LOG).createIndex({ at: 1 }, { expireAfterSeconds: 60 * 60 * 24 });
  } catch {
    /* not every MongoDB-compatible database supports expiring indexes */
  }

  await removeRetiredDemoRows();
  await moveGalleryIntoAlbums();

  await seedIfEmpty(SLUG_COLLECTIONS.announcements, source.announcements);
  await seedIfEmpty(SLUG_COLLECTIONS.blogPosts, source.blogPosts);
  await seedIfEmpty(SLUG_COLLECTIONS.events, source.events);
  await seedIfEmpty(SLUG_COLLECTIONS.associations, source.associations);
  await seedIfEmpty(ID_COLLECTIONS.executives, source.executives);
  await fillExecutiveLevelsDecember2026();
  await seedIfEmpty(SLUG_COLLECTIONS.galleryAlbums, source.galleryAlbums);
  await seedIfEmpty(ID_COLLECTIONS.galleryItems, source.galleryItems);
  await seedIfEmpty(ID_COLLECTIONS.sponsors, source.sponsors);
  await seedIfEmpty(ID_COLLECTIONS.pastQuestions, source.pastQuestions);
  await seedIfEmpty(ID_COLLECTIONS.academicResources, source.academicResources);
  await updateAcademicResourcesDecember2026();
  await moveAcademicResourcesToFacultyDrive();
  await pointFirstFacultyCardAtFacultyDrive();
  await addNewFacultyDriveFolders();
  await seedIfEmpty(PAGES, source.infoPages);

  const settingsCol = db.collection(SETTINGS);
  if ((await settingsCol.estimatedDocumentCount()) === 0) {
    await settingsCol.insertOne({ id: SETTINGS_ID, ...source.settings });
  }
}

async function listAll<T>(name: string, fallback: T[]): Promise<T[]> {
  if (!isMongoConfigured()) return fallback;
  await ensureReady();
  const docs = await (await getDb()).collection(name).find().toArray();
  return docs.map((doc) => asItem<T>(doc));
}

async function findById<T>(name: string, id: string, fallback: T[]): Promise<T | null> {
  if (!isMongoConfigured()) return fallback.find((item) => (item as { id: string }).id === id) ?? null;
  await ensureReady();
  const doc = await (await getDb()).collection(name).findOne({ id });
  return doc ? asItem<T>(doc) : null;
}

async function upsertById<T extends { id: string }>(name: string, item: T) {
  if (!isMongoConfigured()) {
    throw new Error("Database is not connected. Set MONGODB_URI to save changes.");
  }
  await ensureReady();
  await (await getDb()).collection(name).replaceOne({ id: item.id }, { ...item } as Document, { upsert: true });
}

async function upsertBySlug<T extends { id: string; slug: string }>(name: SlugCollection, item: T, label: string) {
  if (!isMongoConfigured()) {
    throw new Error("Database is not connected. Set MONGODB_URI to save changes.");
  }
  await ensureReady();
  const col = (await getDb()).collection(name);
  const clash = await col.findOne({ slug: item.slug, id: { $ne: item.id } });
  if (clash) throw new Error(`That URL slug is already used by another ${label}.`);
  await col.replaceOne({ id: item.id }, { ...item } as Document, { upsert: true });
}

async function removeById(name: string, id: string) {
  if (!isMongoConfigured()) {
    throw new Error("Database is not connected. Set MONGODB_URI to save changes.");
  }
  await ensureReady();
  await (await getDb()).collection(name).deleteOne({ id });
}

export async function recordActivity(summary: string, entity: string, by?: string) {
  if (!isMongoConfigured()) return;
  try {
    await ensureReady();
    // Imported here because lib/auth reads accounts from this module.
    const { currentAdminLabel } = await import("@/lib/auth");
    await (await getDb()).collection(ACTIVITY).insertOne({
      id: crypto.randomUUID(),
      at: new Date().toISOString(),
      summary,
      entity,
      by: by ?? (await currentAdminLabel()),
    });
  } catch {
    /* activity must not block a save */
  }
}

export async function listAnnouncements() {
  const items = await listAll<Announcement>(SLUG_COLLECTIONS.announcements, source.announcements);
  return [...items].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function listBlogPosts() {
  const items = await listAll<BlogPost>(SLUG_COLLECTIONS.blogPosts, source.blogPosts);
  return [...items].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function listEvents() {
  const items = await listAll<MsaEvent>(SLUG_COLLECTIONS.events, source.events);
  return [...items].sort(
    (a, b) => (b.startsAt ?? "").localeCompare(a.startsAt ?? "") || b.updatedAt.localeCompare(a.updatedAt),
  );
}

export async function listExecutives() {
  const items = await listAll<Executive>(ID_COLLECTIONS.executives, source.executives);
  return [...items].sort((a, b) => a.order - b.order);
}

export async function listAssociations() {
  return listAll<Association>(SLUG_COLLECTIONS.associations, source.associations);
}

export async function listGalleryItems() {
  return listAll<GalleryItem>(ID_COLLECTIONS.galleryItems, source.galleryItems);
}

export async function listGalleryAlbums() {
  const items = await listAll<GalleryAlbum>(SLUG_COLLECTIONS.galleryAlbums, source.galleryAlbums);
  return [...items].sort(
    (a, b) => (b.takenAt ?? "").localeCompare(a.takenAt ?? "") || b.createdAt.localeCompare(a.createdAt),
  );
}

export async function getGalleryAlbumById(id: string) {
  return findById<GalleryAlbum>(SLUG_COLLECTIONS.galleryAlbums, id, source.galleryAlbums);
}

export async function listAlbumPhotos(albumId: string) {
  const items = isMongoConfigured()
    ? await (async () => {
        await ensureReady();
        const docs = await (await getDb()).collection(ID_COLLECTIONS.galleryItems).find({ albumId }).toArray();
        return docs.map((doc) => asItem<GalleryItem>(doc));
      })()
    : source.galleryItems.filter((item) => item.albumId === albumId);
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export async function upsertGalleryAlbum(item: GalleryAlbum) {
  await upsertBySlug(SLUG_COLLECTIONS.galleryAlbums, item, "album");
}

/** Removes the album and every photo record in it. Files stay in R2. */
export async function deleteGalleryAlbumById(id: string) {
  await removeById(SLUG_COLLECTIONS.galleryAlbums, id);
  await (await getDb()).collection(ID_COLLECTIONS.galleryItems).deleteMany({ albumId: id });
}

export async function insertGalleryItems(items: GalleryItem[]) {
  if (!isMongoConfigured()) {
    throw new Error("Database is not connected. Set MONGODB_URI to save changes.");
  }
  if (!items.length) return;
  await ensureReady();
  await (await getDb()).collection(ID_COLLECTIONS.galleryItems).insertMany(items.map((item) => ({ ...item })));
}

export async function listSponsors() {
  return listAll<Sponsor>(ID_COLLECTIONS.sponsors, source.sponsors);
}

export async function listPastQuestions() {
  const items = await listAll<PastQuestion>(ID_COLLECTIONS.pastQuestions, source.pastQuestions);
  return [...items].sort((a, b) => a.level - b.level || a.courseCode.localeCompare(b.courseCode));
}

export async function listInfoPages() {
  return listAll<InfoPage>(PAGES, source.infoPages);
}

export async function getSettingsRecord() {
  const fallback = source.settings;
  if (!isMongoConfigured()) return fallback;
  await ensureReady();
  const doc = await (await getDb()).collection(SETTINGS).findOne({ id: SETTINGS_ID });
  if (!doc) return fallback;
  const item = asItem<SiteSettings & { id?: string }>(doc);
  delete item.id;
  return {
    ...fallback,
    ...item,
    contact: { ...fallback.contact, ...item.contact },
    socials: item.socials?.length ? item.socials : fallback.socials,
  };
}

export async function listAdminAccounts() {
  const items = await listAll<AdminAccount>(ID_COLLECTIONS.adminAccounts, source.adminAccounts);
  return [...items].sort((a, b) => a.name.localeCompare(b.name));
}

export async function listActivity(limit = 50) {
  if (!isMongoConfigured()) return source.activity.slice(0, limit);
  await ensureReady();
  const docs = await (await getDb()).collection(ACTIVITY).find().sort({ at: -1 }).limit(limit).toArray();
  return docs.map((doc) => asItem<ActivityEntry>(doc));
}

export async function getAnnouncementById(id: string) {
  return findById<Announcement>(SLUG_COLLECTIONS.announcements, id, source.announcements);
}

export async function getBlogPostById(id: string) {
  return findById<BlogPost>(SLUG_COLLECTIONS.blogPosts, id, source.blogPosts);
}

export async function getEventById(id: string) {
  return findById<MsaEvent>(SLUG_COLLECTIONS.events, id, source.events);
}

export async function getExecutiveById(id: string) {
  return findById<Executive>(ID_COLLECTIONS.executives, id, source.executives);
}

export async function getAssociationById(id: string) {
  return findById<Association>(SLUG_COLLECTIONS.associations, id, source.associations);
}

export async function getGalleryItemById(id: string) {
  return findById<GalleryItem>(ID_COLLECTIONS.galleryItems, id, source.galleryItems);
}

export async function listAcademicResources() {
  return listAll<AcademicResource>(ID_COLLECTIONS.academicResources, source.academicResources);
}

export async function getAcademicResourceById(id: string) {
  return findById<AcademicResource>(ID_COLLECTIONS.academicResources, id, source.academicResources);
}

export async function upsertAcademicResource(item: AcademicResource) {
  await upsertById(ID_COLLECTIONS.academicResources, item);
}

export async function deleteAcademicResourceById(id: string) {
  await removeById(ID_COLLECTIONS.academicResources, id);
}

export async function getSponsorById(id: string) {
  return findById<Sponsor>(ID_COLLECTIONS.sponsors, id, source.sponsors);
}

export async function getPastQuestionById(id: string) {
  return findById<PastQuestion>(ID_COLLECTIONS.pastQuestions, id, source.pastQuestions);
}

/** An account by email, or null; reads the database directly so a deactivation applies at once. */
export async function findAdminAccountByEmail(email: string) {
  const wanted = email.trim().toLowerCase();
  if (!isMongoConfigured()) return source.adminAccounts.find((item) => item.email.toLowerCase() === wanted) ?? null;
  await ensureReady();
  const doc = await (await getDb()).collection(ID_COLLECTIONS.adminAccounts).findOne({ email: wanted });
  return doc ? asItem<AdminAccount>(doc) : null;
}

export type SignInCode = {
  id: string;
  email: string;
  accountId: string;
  codeHash: string;
  createdAt: Date;
  expiresAt: Date;
  attempts: number;
};

async function signInCodes() {
  if (!isMongoConfigured()) throw new Error("Database is not connected. Set MONGODB_URI to use email sign-in.");
  await ensureReady();
  return (await getDb()).collection(SIGN_IN_CODES);
}

/** Saves a new code for an email and drops any earlier unused ones. */
export async function saveSignInCode(code: SignInCode) {
  const col = await signInCodes();
  await col.deleteMany({ email: code.email, id: { $ne: code.id } });
  await col.insertOne({ ...code });
}

/** Sign-in requests for an email (or "*" for all) since a time, kept a day for rate limits. */
export async function countSignInRequestsSince(email: string, since: Date) {
  await signInCodes();
  const filter = email === "*" ? { at: { $gte: since } } : { email, at: { $gte: since } };
  return (await getDb()).collection(SIGN_IN_LOG).countDocuments(filter);
}

export async function logSignInRequest(email: string) {
  const codes = await signInCodes();
  const log = (await getDb()).collection(SIGN_IN_LOG);
  const now = Date.now();
  await Promise.all([
    log.deleteMany({ at: { $lt: new Date(now - 24 * 60 * 60 * 1000) } }),
    codes.deleteMany({ expiresAt: { $lt: new Date(now - 60 * 60 * 1000) } }),
  ]);
  await log.insertOne({ email, at: new Date(now) });
}

export async function latestSignInCode(email: string) {
  const doc = await (await signInCodes()).findOne({ email }, { sort: { createdAt: -1 } });
  return doc ? asItem<SignInCode>(doc) : null;
}

export async function countSignInCodeAttempt(id: string) {
  await (await signInCodes()).updateOne({ id }, { $inc: { attempts: 1 } });
}

export async function deleteSignInCodesFor(email: string) {
  await (await signInCodes()).deleteMany({ email });
}

export async function getAdminAccountById(id: string) {
  return findById<AdminAccount>(ID_COLLECTIONS.adminAccounts, id, source.adminAccounts);
}

export async function getInfoPageBySlug(slug: string) {
  const pages = await listInfoPages();
  return pages.find((page) => page.slug === slug) ?? null;
}

export async function upsertAnnouncement(item: Announcement) {
  await upsertBySlug(SLUG_COLLECTIONS.announcements, item, "announcement");
}

export async function upsertBlogPost(item: BlogPost) {
  await upsertBySlug(SLUG_COLLECTIONS.blogPosts, item, "blog post");
}

export async function upsertEvent(item: MsaEvent) {
  await upsertBySlug(SLUG_COLLECTIONS.events, item, "event");
}

export async function upsertExecutive(item: Executive) {
  await upsertById(ID_COLLECTIONS.executives, item);
}

export async function upsertAssociation(item: Association) {
  await upsertBySlug(SLUG_COLLECTIONS.associations, item, "association");
}

export async function upsertGalleryItem(item: GalleryItem) {
  await upsertById(ID_COLLECTIONS.galleryItems, item);
}

export async function upsertSponsor(item: Sponsor) {
  await upsertById(ID_COLLECTIONS.sponsors, item);
}

export async function upsertPastQuestion(item: PastQuestion) {
  await upsertById(ID_COLLECTIONS.pastQuestions, item);
}

export async function upsertAdminAccount(item: AdminAccount) {
  if (!isMongoConfigured()) {
    throw new Error("Database is not connected. Set MONGODB_URI to save changes.");
  }
  await ensureReady();
  const col = (await getDb()).collection(ID_COLLECTIONS.adminAccounts);
  const clash = await col.findOne({ email: item.email.toLowerCase(), id: { $ne: item.id } });
  if (clash) throw new Error("That email is already used by another administrator.");
  await col.replaceOne({ id: item.id }, { ...item, email: item.email.toLowerCase() } as Document, { upsert: true });
}

export async function upsertInfoPage(item: InfoPage) {
  if (!isMongoConfigured()) {
    throw new Error("Database is not connected. Set MONGODB_URI to save changes.");
  }
  await ensureReady();
  await (await getDb()).collection(PAGES).replaceOne({ slug: item.slug }, { ...item } as Document, { upsert: true });
}

export async function upsertSettings(item: SiteSettings) {
  if (!isMongoConfigured()) {
    throw new Error("Database is not connected. Set MONGODB_URI to save changes.");
  }
  await ensureReady();
  await (await getDb())
    .collection(SETTINGS)
    .replaceOne({ id: SETTINGS_ID }, { id: SETTINGS_ID, ...item } as Document, { upsert: true });
}

export async function deleteAnnouncementById(id: string) {
  await removeById(SLUG_COLLECTIONS.announcements, id);
}

export async function deleteBlogPostById(id: string) {
  await removeById(SLUG_COLLECTIONS.blogPosts, id);
}

export async function deleteEventById(id: string) {
  await removeById(SLUG_COLLECTIONS.events, id);
}

export async function deleteExecutiveById(id: string) {
  await removeById(ID_COLLECTIONS.executives, id);
}

export async function deleteAssociationById(id: string) {
  await removeById(SLUG_COLLECTIONS.associations, id);
}

export async function deleteGalleryItemById(id: string) {
  await removeById(ID_COLLECTIONS.galleryItems, id);
}

export async function deleteSponsorById(id: string) {
  await removeById(ID_COLLECTIONS.sponsors, id);
}

export async function deletePastQuestionById(id: string) {
  await removeById(ID_COLLECTIONS.pastQuestions, id);
}

export async function deleteAdminAccountById(id: string) {
  await removeById(ID_COLLECTIONS.adminAccounts, id);
}

export async function listNewsComments(slug: string) {
  if (!isMongoConfigured()) return [];
  await ensureReady();
  const docs = await (await getDb()).collection(COMMENTS).find({ slug }).sort({ createdAt: 1 }).toArray();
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

/** Likes per notice slug. */
export async function countNewsLikesBySlug() {
  if (!isMongoConfigured()) return {} as Record<string, number>;
  await ensureReady();
  const groups = await (await getDb())
    .collection(LIKES)
    .aggregate<{ _id: string; count: number }>([{ $group: { _id: "$slug", count: { $sum: 1 } } }])
    .toArray();
  return Object.fromEntries(groups.map((group) => [group._id, group.count]));
}

/**
 * Likes or unlikes a notice for one browser, and returns the notice's new count.
 * Setting the same state twice changes nothing, so a double tap can't count twice.
 */
export async function setNewsLike(slug: string, visitor: string, liked: boolean) {
  if (!isMongoConfigured()) throw new Error("Likes cannot be saved until the database is connected.");
  await ensureReady();
  const col = (await getDb()).collection(LIKES);
  if (liked) {
    await col.updateOne({ slug, visitor }, { $setOnInsert: { slug, visitor, at: new Date() } }, { upsert: true });
  } else {
    await col.deleteOne({ slug, visitor });
  }
  return col.countDocuments({ slug });
}

/** Records a like or unlike from a connection and returns how many it made in the last 10 minutes. */
export async function logNewsLike(source: string) {
  await ensureReady();
  const log = (await getDb()).collection(LIKE_LOG);
  const now = Date.now();
  await log.deleteMany({ at: { $lt: new Date(now - 24 * 60 * 60 * 1000) } });
  await log.insertOne({ source, at: new Date(now) });
  return log.countDocuments({ source, at: { $gte: new Date(now - 10 * 60 * 1000) } });
}

export async function insertNewsComment(comment: NewsComment) {
  if (!isMongoConfigured()) {
    throw new Error("Comments cannot be saved until the database is connected.");
  }
  await ensureReady();
  await (await getDb()).collection(COMMENTS).insertOne({ ...comment });
}

export async function listRecentNewsComments(limit = 500) {
  if (!isMongoConfigured()) return [] as NewsComment[];
  await ensureReady();
  const docs = await (await getDb()).collection(COMMENTS).find().sort({ createdAt: -1 }).limit(limit).toArray();
  return docs.map((doc) => asItem<NewsComment>(doc));
}

export async function getNewsCommentById(id: string) {
  if (!isMongoConfigured()) return null;
  await ensureReady();
  const doc = await (await getDb()).collection(COMMENTS).findOne({ id });
  return doc ? asItem<NewsComment>(doc) : null;
}

/**
 * Deletes one comment, and its replies when it is a top-level comment.
 * Returns the notice slug it was on, so the caller can refresh that thread.
 */
export async function deleteNewsCommentById(id: string) {
  if (!isMongoConfigured()) {
    throw new Error("Database is not connected. Set MONGODB_URI to save changes.");
  }
  await ensureReady();
  const col = (await getDb()).collection(COMMENTS);
  const doc = await col.findOneAndDelete({ id });
  if (!doc) return null;
  await col.deleteMany({ parentId: id });
  return asItem<NewsComment>(doc).slug;
}
