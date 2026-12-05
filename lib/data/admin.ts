import "server-only";
import { requireAdmin } from "@/lib/auth";
import * as source from "@/lib/placeholders";
import {
  getAnnouncementById,
  getBlogPostById,
  getEventById,
  listAnnouncements,
  listBlogPosts,
  listEvents,
} from "@/lib/data/store";

/*
 * Admin data access. Unlike the public getters these include drafts, so each one
 * verifies the session itself rather than relying on the layout or proxy.
 */

export async function getAdminContent() {
  await requireAdmin();
  const [announcements, blogPosts, events] = await Promise.all([
    listAnnouncements(),
    listBlogPosts(),
    listEvents(),
  ]);
  return {
    announcements,
    blogPosts,
    events,
    executives: [...source.executives].sort((a, b) => a.order - b.order),
    galleryItems: source.galleryItems,
    sponsors: source.sponsors,
    pastQuestions: source.pastQuestions,
    infoPages: source.infoPages,
    settings: source.settings,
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
