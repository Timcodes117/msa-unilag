import type { Metadata } from "next";
import { AdminPageHeader, NotConnectedNotice } from "@/components/admin/admin-ui";
import { SettingsForm } from "@/components/admin/settings-form";
import { getAdminContent } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Settings" };

export default async function AdminSettingsPage() {
  const { settings } = await getAdminContent();

  return (
    <>
      <AdminPageHeader
        title="Settings"
        description="Academic session, official contact details, and social links."
      />
      <NotConnectedNotice />
      <SettingsForm settings={settings} />
    </>
  );
}
