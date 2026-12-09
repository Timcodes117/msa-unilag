import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminUserForm } from "@/components/admin/admin-user-form";
import { EditorHeader } from "@/components/admin/editor-field";
import { getAdminAccount } from "@/lib/data/admin";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Edit administrator" };

export default async function EditAdminUserPage({ params }: { params: Promise<{ id: string }> }) {
  const item = await getAdminAccount((await params).id);
  if (!item) notFound();

  return (
    <>
      <EditorHeader backHref="/admin/users" backLabel="Administrators" title={item.name} />
      <AdminUserForm item={item} />
    </>
  );
}
