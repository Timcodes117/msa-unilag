import type { Metadata } from "next";
import { previewMetadata } from "@/lib/preview";
import { GalleryAlbum } from "@/components/gallery/gallery-album";
import { PageHeader, Section } from "@/components/layout/container";
import { EmptyState } from "@/components/ui/placeholder";
import { getGalleryAlbums } from "@/lib/data/public";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = previewMetadata({
  title: "Gallery",
  description: "Photos and media from MSA events and activities.",
  path: "/gallery",
});

const linkClass =
  "inline-flex h-10 items-center rounded-full border border-ink/15 bg-white px-4 text-sm font-medium text-ink hover:bg-wash";

export default async function GalleryPage() {
  const albums = await getGalleryAlbums();

  return (
    <>
      <PageHeader eyebrow="Updates" title="Gallery" description="Photos and media from MSA events and activities." />
      {albums.map(({ album, photos }) => (
        <Section key={album.id} id={album.slug} title={album.title}>
          {album.takenAt || album.description ? (
            <p className="-mt-3 mb-6 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
              {[album.takenAt ? formatDate(album.takenAt) : null, album.description].filter(Boolean).join(" · ")}
            </p>
          ) : null}
          {photos.length ? (
            <GalleryAlbum
              items={photos.map((photo) => ({ ...photo, title: photo.caption || album.title, caption: photo.caption || undefined }))}
            />
          ) : null}
          {album.driveUrl || album.videoUrl ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {album.driveUrl ? (
                <a href={album.driveUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  See the full album on Google Drive ↗
                </a>
              ) : null}
              {album.videoUrl ? (
                <a href={album.videoUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Watch the video ↗
                </a>
              ) : null}
            </div>
          ) : null}
        </Section>
      ))}
      {!albums.length ? (
        <Section>
          <EmptyState title="No photos yet" />
        </Section>
      ) : null}
    </>
  );
}
