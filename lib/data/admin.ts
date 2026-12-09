import "server-only";
import { requireAdmin, requireSuperAdmin } from "@/lib/auth";
import {
  getAdminAccountById,
  getAnnouncementById,
  getAssociationById,
  getBlogPostById,
  getEventById,
  getExecutiveById,
  getGalleryAlbumById,
  getInfoPageBySlug,
  getPastQuestionById,
  getSettingsRecord,
  getSponsorById,
  listActivity,
  listAdminAccounts,
  listRecentNewsComments,
  listAnnouncements,
  listAssociations,
  listBlogPosts,
  listEvents,
  listExecutives,
  listAlbumPhotos,
  listGalleryAlbums,
  listGalleryItems,
  listInfoPages,
  listPastQuestions,
  listSponsors,
  listAcademicResources,
  getAcademicResourceById,
} from "@/lib/data/store";

export async function getAdminContent() {
  await requireAdmin();
  const [
    announcements,
    blogPosts,
    events,
    executives,
    associations,
    galleryAlbums,
    sponsors,
    pastQuestions,
    infoPages,
    settings,
    accounts,
    activity,
  ] = await Promise.all([
    listAnnouncements(),
    listBlogPosts(),
    listEvents(),
    listExecutives(),
    listAssociations(),
    listGalleryAlbums(),
    listSponsors(),
    listPastQuestions(),
    listInfoPages(),
    getSettingsRecord(),
    listAdminAccounts(),
    listActivity(12),
  ]);
  return {
    announcements,
    blogPosts,
    events,
    executives,
    associations,
    galleryAlbums,
    sponsors,
    pastQuestions,
    infoPages,
    settings,
    accounts,
    activity,
  };
}

export async function getAdminAnnouncement(id: string) {
  await requireAdmin();
  return getAnnouncementById(id);
}

export async function getAdminBlogPost(id: string) {
  await requireAdmin();
  return getBlogPostById(id);
}

export async function getAdminEvent(id: string) {
  await requireAdmin();
  return getEventById(id);
}

export async function getAdminExecutive(id: string) {
  await requireAdmin();
  return getExecutiveById(id);
}

export async function getAdminAssociation(id: string) {
  await requireAdmin();
  return getAssociationById(id);
}

export type AdminAlbumCard = Awaited<ReturnType<typeof getAdminGallery>>[number];

/** Every album, newest first, with its photo count and cover image. */
export async function getAdminGallery() {
  await requireAdmin();
  const [albums, items] = await Promise.all([listGalleryAlbums(), listGalleryItems()]);
  const byAlbum = Map.groupBy(items, (item) => item.albumId ?? "");
  return albums.map((album) => {
    const photos = (byAlbum.get(album.id) ?? []).filter((item) => item.source?.type === "upload");
    const cover = photos.find((item) => item.id === album.coverId) ?? photos.sort((a, b) => (a.order ?? 0) - (b.order ?? 0))[0];
    return {
      ...album,
      photoCount: photos.length,
      coverSrc: cover?.source?.type === "upload" ? cover.source.src : null,
    };
  });
}

export async function getAdminAlbum(id: string) {
  await requireAdmin();
  const album = await getGalleryAlbumById(id);
  if (!album) return null;
  const photos = (await listAlbumPhotos(id)).flatMap((item) =>
    item.source?.type === "upload"
      ? [{ id: item.id, caption: item.title, src: item.source.src, kind: item.kind ?? ("image" as const) }]
      : [],
  );
  return { album, photos };
}

export async function getAdminAcademicResources() {
  await requireAdmin();
  return (await listAcademicResources()).sort(
    (a, b) => (a.association ?? "").localeCompare(b.association ?? "") || a.level - b.level || a.order - b.order,
  );
}

export async function getAdminAcademicResource(id: string) {
  await requireAdmin();
  return getAcademicResourceById(id);
}

export async function getAdminSponsor(id: string) {
  await requireAdmin();
  return getSponsorById(id);
}

export async function getAdminPastQuestion(id: string) {
  await requireAdmin();
  return getPastQuestionById(id);
}

export async function getAdminInfoPage(slug: string) {
  await requireAdmin();
  return getInfoPageBySlug(slug);
}

export async function getAdminAccount(id: string) {
  await requireSuperAdmin();
  return getAdminAccountById(id);
}

export async function getAdminComments() {
  await requireAdmin();
  const [comments, announcements] = await Promise.all([listRecentNewsComments(), listAnnouncements()]);
  const titles = new Map(announcements.map((item) => [item.slug, item.title]));
  const names = new Map(comments.map((comment) => [comment.id, comment.name]));
  const replyCounts = new Map<string, number>();
  for (const comment of comments) {
    if (comment.parentId) replyCounts.set(comment.parentId, (replyCounts.get(comment.parentId) ?? 0) + 1);
  }
  return comments.map((comment) => ({
    ...comment,
    noticeTitle: titles.get(comment.slug) ?? null,
    replyingTo: comment.parentId ? (comment.replyToName ?? names.get(comment.parentId) ?? "a removed comment") : null,
    replyCount: replyCounts.get(comment.id) ?? 0,
  }));
}
