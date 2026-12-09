import type { Metadata } from "next";
import { GalleryAlbum } from "@/components/gallery/gallery-album";
import { PageHeader, Section } from "@/components/layout/container";
import { EmptyState } from "@/components/ui/placeholder";
import { getGalleryItems } from "@/lib/data/public";

export const metadata: Metadata = { title: "Gallery" };

export default async function GalleryPage() {
  const items = await getGalleryItems();
  const uploaded = items.filter((item) => item.source?.type === "upload");
  const drive = items.filter((item) => item.source?.type === "drive");
  const albums = Map.groupBy(uploaded, (item) => item.album ?? "Other");

  return (
    <>
      <PageHeader
        eyebrow="Updates"
        title="Gallery"
        description="Photos and media from MSA events and activities."
      />
      {uploaded.length ? (
        [...albums].map(([album, albumItems]) => (
          <Section key={album} title={album}>
            <GalleryAlbum
              items={albumItems.flatMap((item) =>
                item.source?.type === "upload"
                  ? [{ id: item.id, title: item.title, src: item.source.src, kind: item.kind ?? "image" }]
                  : [],
              )}
            />
          </Section>
        ))
      ) : null}
      {drive.length ? (
        <Section title="Drive albums">
          <ul className="grid gap-3 sm:grid-cols-2">
            {drive.map((item) => (
              <li key={item.id}>
                <a
                  href={item.source?.type === "drive" ? item.source.url : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-[1.5rem] border border-ink/10 bg-white px-5 py-4 text-sm font-medium text-ink hover:bg-wash"
                >
                  {item.title}
                  <span className="mt-1 block text-xs font-normal text-muted-foreground">
                    {item.kind === "video" ? "Video" : "Album"} · Google Drive
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
      {!uploaded.length && !drive.length ? (
        <Section>
          <EmptyState title="No photos yet" />
        </Section>
      ) : null}
    </>
  );
}
