import type { Metadata } from "next";
import { AdminUserForm } from "@/components/admin/admin-user-form";
import { EditorHeader } from "@/components/admin/editor-field";
import { requireSuperAdmin } from "@/lib/auth";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Add administrator" };

export default async function NewAdminUserPage() {
  await requireSuperAdmin();
  return (
    <>
      <EditorHeader backHref="/admin/users" backLabel="Administrators" title="Add administrator" />
      <AdminUserForm />
    </>
  );
}
