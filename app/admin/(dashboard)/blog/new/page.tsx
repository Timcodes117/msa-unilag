import type { Metadata } from "next";
import { BlogForm } from "@/components/admin/blog-form";
import { EditorHeader } from "@/components/admin/editor-field";
import { requireAdmin } from "@/lib/auth";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "New post" };

export default async function NewBlogPostPage() {
  await requireAdmin();
  return (
    <>
      <EditorHeader backHref="/admin/blog" backLabel="Blog" title="New post" status="draft" />
      <BlogForm />
    </>
  );
}
