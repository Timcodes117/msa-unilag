"use server";

import { updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { deleteNewsCommentById, recordActivity } from "@/lib/data/store";

export async function deleteNewsComment(id: string) {
  await requireAdmin();
  const slug = await deleteNewsCommentById(id);
  await recordActivity("Removed a comment", "comments");
  updateTag("comments");
  if (slug) updateTag(`comments:${slug}`);
}
