import "server-only";
import { requireAdmin } from "@/lib/auth";
import * as source from "@/lib/placeholders";

/*
 * Admin data access. Unlike the public getters these include drafts, so each one
 * verifies the session itself rather than relying on the layout or proxy.
 */

export async function getAdminContent() {
  await requireAdmin();
  return {
    announcements: source.announcements,
    blogPosts: source.blogPosts,
    events: source.events,
    executives: [...source.executives].sort((a, b) => a.order - b.order),
    galleryItems: source.galleryItems,
    sponsors: source.sponsors,
    pastQuestions: source.pastQuestions,
    infoPages: source.infoPages,
    settings: source.settings,
  };
}
