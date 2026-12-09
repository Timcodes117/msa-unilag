import type { Metadata } from "next";
import { AdminUserForm } from "@/components/admin/admin-user-form";
import { EditorHeader } from "@/components/admin/editor-field";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Add administrator" };

export default async function NewAdminUserPage() {
  await requireAdmin();
  return (
    <>
      <EditorHeader backHref="/admin/users" backLabel="Administrators" title="Add administrator" />
      <AdminUserForm />
    </>
  );
}
