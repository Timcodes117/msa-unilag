import Link from "next/link";
import { AdminPageHeader, NotConnectedNotice } from "@/components/admin/admin-ui";
import { getAdminContent } from "@/lib/data/admin";

export default async function AdminOverviewPage() {
  const content = await getAdminContent();

  const cards = [
    { label: "Announcements", href: "/admin/news", items: content.announcements },
    { label: "Blog posts", href: "/admin/blog", items: content.blogPosts },
    { label: "Events", href: "/admin/events", items: content.events },
    { label: "Gallery items", href: "/admin/gallery", items: content.galleryItems },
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
              href={card.href}
              className="rounded-[28px] bg-white p-6 shadow-[0_8px_40px_-12px_rgba(15,23,42,0.08)] transition-transform hover:-translate-y-0.5"
            >
              <p className="text-sm text-slate-500">{card.label}</p>
              <p className="mt-2 text-4xl font-bold tracking-tight text-slate-900">{card.items.length}</p>
              <p className="mt-2 text-xs text-slate-400">{drafts > 0 ? `${drafts} draft` : "On the public site"}</p>
            </Link>
          );
        })}
      </div>
    </>
  );
}
