"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { getAnnouncement } from "@/lib/data/public";
import { insertNewsComment } from "@/lib/data/store";
import type { NewsComment } from "@/lib/types";

export type CommentActionState = { error: string | null; comment?: NewsComment };

function isNextControlFlow(error: unknown) {
  return Boolean(
    error &&
      typeof error === "object" &&
      "digest" in error &&
      typeof error.digest === "string" &&
      error.digest.startsWith("NEXT_"),
  );
}

function clean(value: string, max: number) {
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

export async function postNewsComment(
  slug: string,
  _prev: CommentActionState,
  formData: FormData,
): Promise<CommentActionState> {
  try {
    // Hidden field people never see; bots that fill every input get a quiet no-op.
    if (String(formData.get("website") ?? "").trim()) {
      redirect(`/news/${slug}#comments`);
    }
    const name = clean(String(formData.get("name") ?? ""), 40);
    const message = String(formData.get("message") ?? "")
      .replace(/\r\n/g, "\n")
      .trim()
      .slice(0, 1000);

    if (name.length < 2) {
      return { error: "Add your name so people know who wrote the comment." };
    }
    if (message.length < 2) {
      return { error: "Write a short message before posting." };
    }

    const post = await getAnnouncement(slug);
    if (!post) {
      return { error: "This notice is not available for comments." };
    }

    const comment: NewsComment = {
      id: crypto.randomUUID(),
      slug,
      name,
      message,
      createdAt: new Date().toISOString(),
    };

    await insertNewsComment(comment);
    updateTag("comments");
    updateTag(`comments:${slug}`);
    redirect(`/news/${slug}#comments`);
  } catch (error) {
    if (isNextControlFlow(error)) throw error;
    return {
      error: error instanceof Error ? error.message : "The comment could not be posted. Try again.",
    };
  }
}
