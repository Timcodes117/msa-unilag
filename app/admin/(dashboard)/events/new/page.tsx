import type { Metadata } from "next";
import { EditorHeader } from "@/components/admin/editor-field";
import { EventForm } from "@/components/admin/event-form";
import { requireAdmin } from "@/lib/auth";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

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
