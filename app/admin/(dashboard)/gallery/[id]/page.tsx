import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { deleteAlbum } from "@/app/admin/gallery-actions";
import { DeleteContentButton } from "@/components/admin/delete-content-button";
import { EditorCard, EditorHeader } from "@/components/admin/editor-field";
import { AlbumDetailsForm } from "@/components/admin/gallery/album-details-form";
import { AlbumSteps } from "@/components/admin/gallery/album-steps";
import { PhotoGrid } from "@/components/admin/gallery/photo-grid";
import { PhotoUploader } from "@/components/admin/gallery/photo-uploader";
import { PublishCard } from "@/components/admin/gallery/publish-card";
import { getAdminAlbum } from "@/lib/data/admin";
import { toPublicHref } from "@/lib/urls";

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
      <AlbumSteps done={[true, photos.length > 0, published]} />
      {query.created === "1" && !photos.length ? (
        <p className="rounded-[20px] bg-emerald-50 px-5 py-3 text-sm text-emerald-900">
          Album created. Now add your photos below.
        </p>
      ) : null}

      <section id="photos" className="scroll-mt-6">
        <EditorCard>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Step 2: Add photos</h2>
              <p className="mt-1 text-sm text-slate-500">
                {photos.length
                  ? `${photos.length} photo${photos.length === 1 ? "" : "s"} in this album. The cover photo is shown first on the Gallery page.`
                  : "Choose the best shots from the programme. You can add more later."}
              </p>
            </div>
          </div>
          <PhotoUploader albumId={album.id} highlight={!photos.length} />
          <PhotoGrid albumId={album.id} coverId={album.coverId} photos={photos} />
        </EditorCard>
      </section>

      <PublishCard
        albumId={album.id}
        published={published}
        ready={ready}
        viewHref={toPublicHref(`/gallery#${album.slug}`)}
      />

      <AlbumDetailsForm album={album} saved={query.saved === "1"} />

      <DeleteContentButton
        action={deleteAlbum.bind(null, album.id)}
        label={photos.length ? `this album and its ${photos.length} photo${photos.length === 1 ? "" : "s"}` : "this album"}
      />
    </>
  );
}
