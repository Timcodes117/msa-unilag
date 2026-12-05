import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NotConnectedNotice } from "@/components/admin/admin-ui";
import { EditorHeader } from "@/components/admin/editor-field";
import { EventForm } from "@/components/admin/event-form";
import { getAdminEvent } from "@/lib/data/admin";
import { isContentStoreWritable } from "@/lib/data/store";

export const metadata: Metadata = { title: "Edit event" };

export default async function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getAdminEvent(id);
  if (!item) notFound();

  return (
    <>
      <EditorHeader backHref="/admin/events" backLabel="Events" title={item.title} status={item.status} />
      {isContentStoreWritable() ? <EventForm item={item} /> : <NotConnectedNotice />}
    </>
  );
}
