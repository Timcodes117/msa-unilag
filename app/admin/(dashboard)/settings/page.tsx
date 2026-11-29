import type { Metadata } from "next";
import { AdminPageHeader, NotConnectedNotice } from "@/components/admin/admin-ui";
import { Button } from "@/components/ui/button";
import { getAdminContent } from "@/lib/data/admin";
import { fieldClass } from "@/lib/utils";

export const metadata: Metadata = { title: "Settings" };

export default async function AdminSettingsPage() {
  const { settings } = await getAdminContent();

  return (
    <>
      <AdminPageHeader title="Settings" />
      <NotConnectedNotice />
      <form className="max-w-md space-y-4 rounded-[1.75rem] bg-white p-6 shadow-card">
        <label className="block space-y-1 text-sm">
          <span className="font-medium">Current academic session</span>
          <input
            name="currentSession"
            defaultValue={settings.currentSession}
            pattern="\d{4}/\d{4}"
            placeholder="2025/2026"
            className={fieldClass}
          />
        </label>
        <p className="text-sm text-muted-foreground">
          Updating the session once moves every executive&apos;s displayed level forward
          automatically. Use per-person overrides on the Leadership page for exceptions.
        </p>
        <Button type="submit" disabled>
          Save
        </Button>
      </form>
    </>
  );
}
