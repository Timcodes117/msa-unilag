import type { Metadata } from "next";
import { GalleryAlbum } from "@/components/gallery/gallery-album";
import { PageHeader, Section } from "@/components/layout/container";
import { EmptyState } from "@/components/ui/placeholder";
import { getGalleryItems } from "@/lib/data/public";

export const metadata: Metadata = { title: "Gallery" };

export default async function GalleryPage() {
  const items = (await getGalleryItems()).filter((item) => item.source?.type === "upload");
  const albums = Map.groupBy(items, (item) => item.album ?? "Other");

  return (
    <>
      <PageHeader
        eyebrow="Updates"
        title="Gallery"
        description="Photos and media from MSA events and activities."
      />
      {items.length ? (
        [...albums].map(([album, albumItems]) => (
          <Section key={album} title={album}>
            <GalleryAlbum
              items={albumItems.flatMap((item) =>
                item.source?.type === "upload" ? [{ id: item.id, title: item.title, src: item.source.src }] : [],
              )}
            />
          </Section>
        ))
      ) : (
        <Section>
          <EmptyState title="No photos yet" />
        </Section>
      )}
    </>
  );
}
