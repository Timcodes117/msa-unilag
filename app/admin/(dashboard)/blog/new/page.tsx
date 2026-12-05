import type { Metadata } from "next";
import { NotConnectedNotice } from "@/components/admin/admin-ui";
import { BlogForm } from "@/components/admin/blog-form";
import { EditorHeader } from "@/components/admin/editor-field";
import { isContentStoreWritable } from "@/lib/data/store";

export const metadata: Metadata = { title: "New post" };

export default function NewBlogPostPage() {
  if (!isContentStoreWritable()) {
    return (
      <>
        <EditorHeader backHref="/admin/blog" backLabel="Blog" title="New post" />
        <NotConnectedNotice />
      </>
    );
  }

  return (
    <>
      <EditorHeader backHref="/admin/blog" backLabel="Blog" title="New post" status="draft" />
      <BlogForm />
    </>
  );
}
