import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorHeader } from "@/components/admin/editor-field";
import { EventForm } from "@/components/admin/event-form";
import { getAdminEvent } from "@/lib/data/admin";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Edit event" };

export default async function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getAdminEvent(id);
  if (!item) notFound();

  return (
    <>
      <EditorHeader backHref="/admin/events" backLabel="Events" title={item.title} status={item.status} />
      <EventForm item={item} />
    </>
  );
}
