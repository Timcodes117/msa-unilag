import type { Metadata } from "next";
import { deleteNewsComment } from "@/app/admin/comment-actions";
import { AdminSearch } from "@/components/admin/admin-search";
import { AdminPageHeader, AdminTable, NotConnectedNotice } from "@/components/admin/admin-ui";
import { DeleteCommentButton } from "@/components/admin/delete-comment-button";
import { getAdminComments } from "@/lib/data/admin";
import { formatDate, matchesQuery } from "@/lib/utils";
import { toPublicHref } from "@/lib/urls";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Comments" };

export default async function AdminCommentsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const [comments, { q = "" }] = await Promise.all([getAdminComments(), searchParams]);
  const rows = comments.filter((row) => matchesQuery(q, row.name, row.message, row.noticeTitle ?? row.slug));

  return (
    <>
      <AdminPageHeader
        title="Comments"
        description="What visitors have written on notices, newest first. Delete anything that is spam or abusive."
      />
      <NotConnectedNotice />
      <AdminSearch placeholder="Search name, message or notice" />
      <AdminTable
        rows={rows}
        columns={[
          {
            header: "Comment",
            cell: (row) => (
              <div className="max-w-xl">
                {row.replyingTo ? <p className="mb-0.5 text-xs text-slate-500">↳ Reply to {row.replyingTo}</p> : null}
                <p className="font-medium text-slate-900">{row.name}</p>
                <p className="mt-1 whitespace-pre-line break-words text-slate-600">{row.message}</p>
              </div>
            ),
          },
          {
            header: "Notice",
            cell: (row) => (
              <a
                href={toPublicHref(`/news/${row.slug}#comments`)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-700 hover:underline"
              >
                {row.noticeTitle ?? `${row.slug} (removed)`}
              </a>
            ),
          },
          { header: "Posted", cell: (row) => formatDate(row.createdAt) },
          {
            header: "",
            cell: (row) => (
              <DeleteCommentButton
                action={deleteNewsComment.bind(null, row.id)}
                note={row.replyCount ? `Also removes ${row.replyCount} ${row.replyCount === 1 ? "reply" : "replies"}.` : undefined}
              />
            ),
          },
        ]}
      />
    </>
  );
}
