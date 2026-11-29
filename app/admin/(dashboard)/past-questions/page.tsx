import type { Metadata } from "next";
import { AdminPageHeader, AdminTable, NotConnectedNotice, StatusBadge } from "@/components/admin/admin-ui";
import { getAdminContent } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Past Questions" };

export default async function AdminPastQuestionsPage() {
  const { pastQuestions } = await getAdminContent();

  return (
    <>
      <AdminPageHeader
        title="Past Questions"
        description="Public by default. Only mark items restricted when MSA has confirmed it."
        createLabel="Upload past question"
      />
      <NotConnectedNotice />
      <AdminTable
        rows={pastQuestions}
        columns={[
          {
            header: "Course",
            cell: (row) => (
              <span>
                <span className="font-medium">{row.courseCode}</span> {row.courseTitle}
              </span>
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
