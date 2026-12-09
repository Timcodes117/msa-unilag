import Link from "next/link";
import { AdminPageHeader, DetailList, NotConnectedNotice, siteSetup } from "@/components/admin/admin-ui";
import { getAdminContent } from "@/lib/data/admin";
import { formatDate } from "@/lib/utils";
import { toAdminHref } from "@/lib/urls";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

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

  const setup = siteSetup();
  const state = (ok: boolean, yes: string, no: string) => (
    <span className={ok ? "text-emerald-700" : "text-amber-700"}>{ok ? yes : no}</span>
  );

  return (
    <>
      <AdminPageHeader
        title="Overview"
        description={`Current academic session: ${content.settings.currentSession}`}
      />
      <NotConnectedNotice />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="flex min-w-0 flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const drafts = card.items.filter((item) => item.status === "draft").length;
          return (
            <Link
              key={card.href}
              href={toAdminHref(card.href)}
              className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
            >
              <p className="text-sm text-slate-500">{card.label}</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{card.items.length}</p>
              <p className="mt-2 text-xs text-slate-400">{drafts > 0 ? `${drafts} draft` : "On the public site"}</p>
            </Link>
          );
        })}
      </div>
      <section className="rounded-xl border border-slate-200 bg-white p-6">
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
                <span className="text-xs text-slate-400">
                  {entry.by ? `${entry.by} · ` : null}
                  {formatDate(entry.at)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-slate-500">Activity appears here after saves go to Atlas.</p>
        )}
      </section>
      </div>
      <aside className="flex flex-col gap-4 lg:sticky lg:top-20">
        <DetailList
          title="Site setup"
          rows={[
            { label: "Database", value: state(setup.database, "Connected", "Not connected") },
            { label: "Photo uploads", value: state(setup.uploads, "Ready", "Not set up") },
            {
              label: "Admin sign-in",
              value: state(setup.signIn, setup.emailSignIn ? "Email codes" : "Shared password only", "Needs fixing"),
            },
            { label: "Academic session", value: content.settings.currentSession },
          ]}
        >
          <Link href={toAdminHref("/admin/setup")} className="text-sm font-medium text-blue-700 hover:underline">
            {setup.missing.length ? `${setup.missing.length} setting${setup.missing.length === 1 ? "" : "s"} missing, see details →` : "View setup status →"}
          </Link>
        </DetailList>
        <DetailList
          title="Quick actions"
          rows={[
            { label: "Post a notice", value: <Link href={toAdminHref("/admin/news/new")} className="text-blue-700 hover:underline">New notice →</Link> },
            { label: "Add an event", value: <Link href={toAdminHref("/admin/events/new")} className="text-blue-700 hover:underline">New event →</Link> },
            { label: "Add photos", value: <Link href={toAdminHref("/admin/gallery/new")} className="text-blue-700 hover:underline">New album →</Link> },
          ]}
        />
      </aside>
      </div>
    </>
  );
}
