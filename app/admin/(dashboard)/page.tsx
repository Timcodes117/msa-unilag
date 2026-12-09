import Link from "next/link";
import { AdminPageHeader, NotConnectedNotice } from "@/components/admin/admin-ui";
import { getAdminContent } from "@/lib/data/admin";
import { formatDate } from "@/lib/utils";
import { toAdminHref } from "@/lib/urls";

export default async function AdminOverviewPage() {
  const content = await getAdminContent();

  const cards = [
    { label: "Announcements", href: "/admin/news", items: content.announcements },
    { label: "Blog posts", href: "/admin/blog", items: content.blogPosts },
    { label: "Events", href: "/admin/events", items: content.events },
    { label: "Gallery albums", href: "/admin/gallery", items: content.galleryAlbums },
    { label: "Sponsors", href: "/admin/sponsors", items: content.sponsors },
    { label: "Past questions", href: "/admin/past-questions", items: content.pastQuestions },
  ];

  return (
    <>
      <AdminPageHeader
        title="Overview"
        description={`Current academic session: ${content.settings.currentSession}`}
      />
      <NotConnectedNotice />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => {
          const drafts = card.items.filter((item) => item.status === "draft").length;
          return (
            <Link
              key={card.href}
              href={toAdminHref(card.href)}
              className="rounded-[28px] bg-white p-6 shadow-[0_8px_40px_-12px_rgba(15,23,42,0.08)] transition-transform hover:-translate-y-0.5"
            >
              <p className="text-sm text-slate-500">{card.label}</p>
              <p className="mt-2 text-4xl font-bold tracking-tight text-slate-900">{card.items.length}</p>
              <p className="mt-2 text-xs text-slate-400">{drafts > 0 ? `${drafts} draft` : "On the public site"}</p>
            </Link>
          );
        })}
      </div>
      <section className="rounded-[28px] bg-white p-6 shadow-[0_8px_40px_-12px_rgba(15,23,42,0.08)]">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-slate-900">Recent activity</h2>
          <Link href={toAdminHref("/admin/activity")} className="text-sm font-medium text-slate-500 hover:text-slate-900">
            View all
          </Link>
        </div>
        {content.activity.length ? (
          <ul className="mt-4 divide-y divide-slate-50">
            {content.activity.map((entry) => (
              <li key={entry.id} className="flex flex-wrap items-baseline justify-between gap-2 py-3 text-sm">
                <span className="text-slate-800">{entry.summary}</span>
                <span className="text-xs text-slate-400">{formatDate(entry.at)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-slate-500">Activity appears here after saves go to Atlas.</p>
        )}
      </section>
    </>
  );
}
