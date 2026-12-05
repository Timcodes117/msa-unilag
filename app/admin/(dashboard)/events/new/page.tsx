import type { Metadata } from "next";
import { NotConnectedNotice } from "@/components/admin/admin-ui";
import { EditorHeader } from "@/components/admin/editor-field";
import { EventForm } from "@/components/admin/event-form";
import { isContentStoreWritable } from "@/lib/data/store";

export const metadata: Metadata = { title: "New event" };

export default function NewEventPage() {
  if (!isContentStoreWritable()) {
    return (
      <>
        <EditorHeader backHref="/admin/events" backLabel="Events" title="New event" />
        <NotConnectedNotice />
      </>
    );
  }

  return (
    <>
      <EditorHeader backHref="/admin/events" backLabel="Events" title="New event" status="draft" />
      <EventForm />
    </>
  );
}
