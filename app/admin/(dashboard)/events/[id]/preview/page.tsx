import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/layout/article";
import { getAdminEvent } from "@/lib/data/admin";
import { photos } from "@/lib/media";
import { formatEventDate } from "@/lib/utils";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Preview event" };

export default async function PreviewEventPage({ params }: { params: Promise<{ id: string }> }) {
  const event = await getAdminEvent((await params).id);
  if (!event) notFound();

  return (
    <div className="space-y-4">
      <p className="rounded-xl border border-amber-200 bg-amber-50 px-6 py-4 text-sm text-amber-900">
        Preview only. {event.status === "published" ? "This is live on the public site." : "Drafts are not visible to visitors."}
      </p>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <Article
          backHref="/admin/events"
          backLabel="Events"
          title={event.title}
          meta={
            event.location
              ? `${formatEventDate(event.startsAt)} · ${event.location}`
              : formatEventDate(event.startsAt)
          }
          image={event.image ?? photos.gate}
          imageClassName={event.image?.className}
          body={event.body}
        />
      </div>
    </div>
  );
}
