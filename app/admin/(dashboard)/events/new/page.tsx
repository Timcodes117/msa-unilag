import type { Metadata } from "next";
import { EditorHeader } from "@/components/admin/editor-field";
import { EventForm } from "@/components/admin/event-form";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "New event" };

export default async function NewEventPage() {
  await requireAdmin();
  return (
    <>
      <EditorHeader backHref="/admin/events" backLabel="Events" title="New event" status="draft" />
      <EventForm />
    </>
  );
}
