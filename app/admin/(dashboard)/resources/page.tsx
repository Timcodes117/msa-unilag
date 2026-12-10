import type { Metadata } from "next";
import Link from "next/link";
import { AdminSearch } from "@/components/admin/admin-search";
import { AdminPageHeader, AdminTable, NotConnectedNotice, StatusBadge, rowLinkClass } from "@/components/admin/admin-ui";
import { deleteAcademicResource } from "@/app/admin/catalog-actions";
import { getAdminAcademicResources, getAdminContent } from "@/lib/data/admin";
import { resourceLevelLabel } from "@/lib/resources";
import { matchesQuery } from "@/lib/utils";
import { toAdminHref } from "@/lib/urls";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Academic Resources" };

export default async function AdminResourcesPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const [resources, { associations }, { q = "" }] = await Promise.all([
    getAdminAcademicResources(),
    getAdminContent(),
    searchParams,
  ]);
  const departmentName = (slug?: string) => associations.find((item) => item.slug === slug)?.name ?? "Whole faculty";
  const rows = resources.filter((row) =>
    matchesQuery(q, row.title, row.description, row.semester, resourceLevelLabel(row.level), departmentName(row.association)),
  );

  return (
    <>
      <AdminPageHeader
        title="Academic Resources"
        description="Drive folders of course outlines, slides and study materials, shown by department and year at the top of the Past Questions page."
        createLabel="Add resource"
        createHref="/admin/resources/new"
      />
      <NotConnectedNotice />
      <AdminSearch placeholder="Search resources" />
      <AdminTable
        rows={rows}
        actions={(row) => ({
          editHref: toAdminHref(`/admin/resources/${row.id}`),
          deleteAction: deleteAcademicResource.bind(null, row.id),
          deleteLabel: "this resource",
        })}
        columns={[
          {
            header: "Title",
            cell: (row) => (
              <Link href={toAdminHref(`/admin/resources/${row.id}`)} className={rowLinkClass}>
                {row.title}
              </Link>
            ),
          },
          { header: "Department", cell: (row) => departmentName(row.association) },
          { header: "Year", cell: (row) => resourceLevelLabel(row.level) },
          { header: "Semester", cell: (row) => row.semester ?? "Whole session" },
          {
            header: "Link",
            cell: (row) =>
              row.url ? (
                <a href={row.url} target="_blank" rel="noreferrer" className="text-blue-700 hover:underline">
                  Open ↗
                </a>
              ) : (
                <span className="text-slate-400">Note only</span>
              ),
          },
          { header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
        ]}
      />
    </>
  );
}
