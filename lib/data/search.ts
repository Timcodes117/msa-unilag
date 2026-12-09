import "server-only";
import { mainNav } from "@/lib/site";
import { resourceLevelLabel } from "@/lib/resources";
import {
  getAcademicResources,
  getAnnouncements,
  getAssociations,
  getGalleryAlbums,
  getBlogPosts,
  getEvents,
  getExecutives,
  getPastQuestions,
} from "./public";

export type SearchResult = { type: string; title: string; href: string; snippet?: string };

/** In-memory search over published content. Replace with database full-text search later. */
export async function searchSite(query: string): Promise<SearchResult[]> {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];

  const [announcements, posts, { upcoming, past }, executives, pastQuestions, resources, associations, albums] =
    await Promise.all([
      getAnnouncements(),
      getBlogPosts(),
      getEvents(),
      getExecutives(),
      getPastQuestions(),
      getAcademicResources(),
      getAssociations(),
      getGalleryAlbums(),
    ]);
  const departmentOf = (slug?: string) => associations.find((item) => item.slug === slug);

  const candidates: (SearchResult & { text: string })[] = [
    ...mainNav
      .flatMap((group) => group.children ?? [{ label: group.label, href: group.href! }])
      .map((link) => ({ type: "Page", title: link.label, href: link.href, text: link.label })),
    ...announcements.map((item) => ({
      type: "News",
      title: item.title,
      href: `/news/${item.slug}`,
      snippet: item.summary,
      text: `${item.title} ${item.summary} ${item.body}`,
    })),
    ...posts.map((post) => ({
      type: "Blog",
      title: post.title,
      href: `/blog/${post.slug}`,
      snippet: post.excerpt,
      text: `${post.title} ${post.excerpt} ${post.body} ${post.author}`,
    })),
    ...[...upcoming, ...past].map((event) => ({
      type: "Event",
      title: event.title,
      href: `/events/${event.slug}`,
      snippet: event.summary,
      text: `${event.title} ${event.summary} ${event.location ?? ""}`,
    })),
    ...executives.map((exec) => ({
      type: "Leadership",
      title: `${exec.position}: ${exec.name}`,
      href: "/leadership",
      text: `${exec.position} ${exec.name} ${exec.department ?? ""}`,
    })),
    ...pastQuestions.map((question) => ({
      type: "Past Question",
      title: `${question.courseCode} ${question.courseTitle}`,
      href: "/past-questions",
      snippet: `${question.level} Level · ${question.session}`,
      text: `${question.courseCode} ${question.courseTitle} ${question.session}`,
    })),
    ...resources.map((item) => {
      const department = departmentOf(item.association);
      const where = department ? department.name : "Whole faculty";
      const when = [item.level ? resourceLevelLabel(item.level) : "", item.semester ? `${item.semester} Semester` : ""]
        .filter(Boolean)
        .join(" · ");
      return {
        type: "Resource",
        title: department && !item.title.includes(department.name) ? `${department.name}: ${item.title}` : item.title,
        href: `/past-questions#resources-${item.association || "faculty"}`,
        snippet: [where, when, item.description].filter(Boolean).join(" · "),
        // Department words let “accounting” find NUASA's bank, and “year 2” or “200” find a year's folders.
        text: `${item.title} ${item.description ?? ""} ${where} ${department?.summary ?? ""} ${when} resources materials drive`,
      };
    }),
    ...associations.map((item) => ({
      type: "Association",
      title: item.name,
      href: `/associations#${item.slug}`,
      snippet: item.summary,
      text: `${item.name} ${item.summary} association department`,
    })),
    ...albums.map(({ album }) => ({
      type: "Gallery",
      title: album.title,
      href: `/gallery#${album.slug}`,
      snippet: album.description,
      text: `${album.title} ${album.description ?? ""} photos gallery`,
    })),
  ];

  return candidates
    .filter((candidate) => {
      const haystack = candidate.text.toLowerCase();
      return terms.every((term) => haystack.includes(term));
    })
    .map(({ type, title, href, snippet }) => ({ type, title, href, snippet }));
}
