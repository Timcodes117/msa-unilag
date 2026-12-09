import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { deleteAlbum } from "@/app/admin/gallery-actions";
import { DetailList, StatusBadge } from "@/components/admin/admin-ui";
import { DeleteContentButton } from "@/components/admin/delete-content-button";
import { EditorCard, EditorHeader } from "@/components/admin/editor-field";
import { AlbumDetailsForm } from "@/components/admin/gallery/album-details-form";
import { AlbumSteps } from "@/components/admin/gallery/album-steps";
import { PhotoGrid } from "@/components/admin/gallery/photo-grid";
import { PhotoUploader } from "@/components/admin/gallery/photo-uploader";
import { PublishActions } from "@/components/admin/gallery/publish-actions";
import { getAdminAlbum } from "@/lib/data/admin";
import { toPublicHref } from "@/lib/urls";
import { formatDate } from "@/lib/utils";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Album" };

export default async function AlbumPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ created?: string; saved?: string }>;
}) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const data = await getAdminAlbum(id);
  if (!data) notFound();
  const { album, photos } = data;
  const published = album.status === "published";
  const ready = photos.length > 0 || Boolean(album.driveUrl || album.videoUrl);

  return (
    <>
      <EditorHeader backHref="/admin/gallery" backLabel="All albums" title={album.title} status={album.status} />
      {!published ? <AlbumSteps done={[true, photos.length > 0, published]} /> : null}
      {query.created === "1" && !photos.length ? (
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm text-emerald-900">
          Album created. Now add your photos below.
        </p>
      ) : null}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="flex min-w-0 flex-col gap-6">
          <section id="photos" className="scroll-mt-20">
            <EditorCard>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Add photos</h2>
                <p className="mt-1 text-sm text-slate-500">
                  {photos.length
                    ? "The cover photo is shown first on the Gallery page."
                    : "Choose the best shots from the programme. You can add more later."}
                </p>
              </div>
              <PhotoUploader albumId={album.id} highlight={!photos.length} />
              {photos.length ? <div className="border-t border-slate-100" /> : null}
              <PhotoGrid albumId={album.id} coverId={album.coverId} photos={photos} />
            </EditorCard>
          </section>

          <AlbumDetailsForm album={album} saved={query.saved === "1"} />

          <DeleteContentButton
            action={deleteAlbum.bind(null, album.id)}
            label={photos.length ? `this album and its ${photos.length} photo${photos.length === 1 ? "" : "s"}` : "this album"}
          />
        </div>

        <aside className="lg:sticky lg:top-20">
          <DetailList
            title="Album"
            rows={[
              { label: "Status", value: <StatusBadge status={album.status} /> },
              { label: "Photos", value: photos.length },
              { label: "Date", value: album.takenAt ? formatDate(album.takenAt) : "—" },
              { label: "Drive link", value: album.driveUrl ? "Added" : "—" },
              { label: "Video link", value: album.videoUrl ? "Added" : "—" },
            ]}
          >
            <PublishActions
              albumId={album.id}
              published={published}
              ready={ready}
              viewHref={toPublicHref(`/gallery#${album.slug}`)}
            />
          </DetailList>
        </aside>
      </div>
    </>
  );
}
