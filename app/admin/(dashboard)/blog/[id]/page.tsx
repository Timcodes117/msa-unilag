import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NotConnectedNotice } from "@/components/admin/admin-ui";
import { BlogForm } from "@/components/admin/blog-form";
import { EditorHeader } from "@/components/admin/editor-field";
import { getAdminBlogPost } from "@/lib/data/admin";
import { isContentStoreWritable } from "@/lib/data/store";

export const metadata: Metadata = { title: "Edit post" };

export default async function EditBlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getAdminBlogPost(id);
  if (!item) notFound();

  return (
    <>
      <EditorHeader backHref="/admin/blog" backLabel="Blog" title={item.title} status={item.status} />
      {isContentStoreWritable() ? <BlogForm item={item} /> : <NotConnectedNotice />}
    </>
  );
}
