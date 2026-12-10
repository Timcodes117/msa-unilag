import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader, NotConnectedNotice, StatusBadge } from "@/components/admin/admin-ui";
import { AdminSearch } from "@/components/admin/admin-search";
import { ButtonLink } from "@/components/ui/button";
import { getAdminGallery } from "@/lib/data/admin";
import { formatDate, matchesQuery } from "@/lib/utils";
import { toAdminHref } from "@/lib/urls";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Gallery" };

const card = "rounded-xl border border-slate-200 bg-white";

export default async function AdminGalleryPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const [albums, { q = "" }] = await Promise.all([getAdminGallery(), searchParams]);
  const rows = albums.filter((album) => matchesQuery(q, album.title, album.description));

  return (
    <>
      <AdminPageHeader
        title="Gallery"
        description="Photos are grouped into albums, one album per programme or occasion."
        createLabel="+ New album"
        createHref="/admin/gallery/new"
      />
      <NotConnectedNotice />
      <section className={`${card} px-6 py-5`}>
        <h2 className="text-sm font-semibold text-slate-900">How to add photos</h2>
        <ol className="mt-3 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
          <li>
            <span className="font-semibold text-slate-900">1. New album.</span> Give it a name, like “Faculty Week 2026”.
          </li>
          <li>
            <span className="font-semibold text-slate-900">2. Add photos.</span> Drag in as many as you like at once.
          </li>
          <li>
            <span className="font-semibold text-slate-900">3. Publish.</span> The album appears on the Gallery page.
          </li>
        </ol>
        <p className="mt-3 text-xs text-slate-500">To add photos to an album that already exists, open it below.</p>
      </section>
      {albums.length > 6 ? <AdminSearch placeholder="Search albums" /> : null}
      {rows.length ? (
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map((album) => (
            <li key={album.id}>
              <Link
                href={toAdminHref(`/admin/gallery/${album.id}`)}
                className={`${card} group block overflow-hidden transition-colors hover:border-slate-300`}
              >
                <div className="relative aspect-[16/10] bg-slate-100">
                  {album.coverSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={album.coverSrc} alt="" className="h-full w-full object-cover" loading="lazy" />
                  ) : (
                    <span className="flex h-full items-center justify-center px-6 text-center text-sm text-slate-400">
                      {album.driveUrl || album.videoUrl ? "Links to Google Drive or a video" : "No photos yet"}
                    </span>
                  )}
                  <span className="absolute right-3 top-3">
                    <StatusBadge status={album.status} />
                  </span>
                </div>
                <div className="px-5 py-4">
                  <p className="font-semibold text-blue-800 underline decoration-blue-300 decoration-2 underline-offset-4 group-hover:decoration-blue-700">{album.title}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    {[
                      `${album.photoCount} photo${album.photoCount === 1 ? "" : "s"}`,
                      album.takenAt ? formatDate(album.takenAt) : null,
                      album.driveUrl ? "Drive link" : null,
                      album.videoUrl ? "Video link" : null,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  <p className="mt-3 text-sm font-medium text-slate-900">
                    {album.photoCount ? "Open to add or manage photos →" : "Open to add photos →"}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <section className={`${card} flex flex-col items-center gap-3 px-6 py-12 text-center`}>
          <p className="text-base font-semibold text-slate-900">{q ? "No albums match that search." : "No albums yet"}</p>
          {!q ? (
            <>
              <p className="max-w-sm text-sm text-slate-500">Start with the most recent programme. It takes about a minute.</p>
              <ButtonLink href={toAdminHref("/admin/gallery/new")}>Create the first album</ButtonLink>
            </>
          ) : null}
        </section>
      )}
    </>
  );
}
