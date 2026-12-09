import "server-only";
import { requireAdmin } from "@/lib/auth";
import {
  getAdminAccountById,
  getAnnouncementById,
  getAssociationById,
  getBlogPostById,
  getEventById,
  getExecutiveById,
  getGalleryItemById,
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
  listGalleryItems,
  listInfoPages,
  listPastQuestions,
  listSponsors,
} from "@/lib/data/store";

export async function getAdminContent() {
  await requireAdmin();
  const [
    announcements,
    blogPosts,
    events,
    executives,
    associations,
    galleryItems,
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
    listGalleryItems(),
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
    galleryItems,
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

export async function getAdminGalleryItem(id: string) {
  await requireAdmin();
  return getGalleryItemById(id);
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
  await requireAdmin();
  return getAdminAccountById(id);
}

export async function getAdminComments() {
  await requireAdmin();
  const [comments, announcements] = await Promise.all([listRecentNewsComments(), listAnnouncements()]);
  const titles = new Map(announcements.map((item) => [item.slug, item.title]));
  return comments.map((comment) => ({ ...comment, noticeTitle: titles.get(comment.slug) ?? null }));
}
