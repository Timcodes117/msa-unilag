import type { Metadata } from "next";
import Link from "next/link";
import { AdminSearch } from "@/components/admin/admin-search";
import { AdminPageHeader, AdminTable, NotConnectedNotice, StatusBadge, rowLinkClass } from "@/components/admin/admin-ui";
import { deletePastQuestion } from "@/app/admin/catalog-actions";
import { getAdminContent } from "@/lib/data/admin";
import { matchesQuery } from "@/lib/utils";
import { toAdminHref } from "@/lib/urls";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Past Questions" };

export default async function AdminPastQuestionsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const [{ pastQuestions }, { q = "" }] = await Promise.all([getAdminContent(), searchParams]);
  const rows = pastQuestions.filter((row) =>
    matchesQuery(q, row.courseCode, row.courseTitle, row.session, row.level),
  );

  return (
    <>
      <AdminPageHeader
        title="Past Questions"
        description="Public by default. Only mark items restricted when MSA has confirmed it."
        createLabel="Add past question"
        createHref="/admin/past-questions/new"
      />
      <NotConnectedNotice />
      <AdminSearch placeholder="Search course code or title" />
      <AdminTable
        rows={rows}
        actions={(row) => ({
          editHref: toAdminHref(`/admin/past-questions/${row.id}`),
          deleteAction: deletePastQuestion.bind(null, row.id),
          deleteLabel: "this past question",
        })}
        columns={[
          {
            header: "Course",
            cell: (row) => (
              <Link href={toAdminHref(`/admin/past-questions/${row.id}`)} className={rowLinkClass}>
                {row.courseCode} {row.courseTitle}
              </Link>
            ),
          },
          { header: "Level", cell: (row) => row.level },
          { header: "Session", cell: (row) => `${row.session} · ${row.semester}` },
          { header: "Access", cell: (row) => (row.access === "public" ? "Public" : "Restricted") },
          { header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
        ]}
      />
    </>
  );
}
