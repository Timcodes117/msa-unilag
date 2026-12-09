import type { Metadata } from "next";
import { BlogForm } from "@/components/admin/blog-form";
import { EditorHeader } from "@/components/admin/editor-field";
import { requireAdmin } from "@/lib/auth";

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
