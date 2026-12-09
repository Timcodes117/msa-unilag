import type { Metadata } from "next";
import { photos } from "@/lib/media";
import { site } from "@/lib/site";

/** The picture shown when a page with none of its own is shared. */
export const defaultPreviewImage = { url: photos.heroVideo.poster, alt: site.name };

type Preview = {
  title: string;
  description?: string;
  /** Site path of the page, e.g. /news/welcome-back. */
  path: string;
  image?: { src: string; alt?: string } | string;
  type?: "website" | "article";
  publishedAt?: string;
};

/**
 * Title, description and picture for link previews (WhatsApp, X, Facebook,
 * LinkedIn). A page's openGraph replaces the layout's whole, so this always
 * sends the full set.
 */
export function previewMetadata({ title, description, path, image, type = "website", publishedAt }: Preview): Metadata {
  const picture =
    typeof image === "string" ? { url: image, alt: title } : image ? { url: image.src, alt: image.alt || title } : defaultPreviewImage;
  const shared = `${title} | ${site.shortName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shared,
      description,
      url: path,
      siteName: site.name,
      locale: "en_NG",
      type,
      ...(type === "article" && publishedAt ? { publishedTime: publishedAt } : {}),
      images: [picture],
    },
    twitter: { card: "summary_large_image", title: shared, description, images: [picture.url] },
  };
}
