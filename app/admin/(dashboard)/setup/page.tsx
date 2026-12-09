import type { Metadata } from "next";
import { connection } from "next/server";
import { AdminPageHeader } from "@/components/admin/admin-ui";
import { pingDatabase } from "@/integrations/mongodb/client";
import { getSetupStatus, type SettingCheck } from "@/lib/setup-status";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Setup status" };

function Pill({ ok, children }: { ok: boolean; children: string }) {
  return (
    <span
      className={
        ok
          ? "inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700"
          : "inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800"
      }
    >
      <span aria-hidden className={ok ? "size-1.5 rounded-full bg-emerald-500" : "size-1.5 rounded-full bg-amber-500"} />
      {children}
    </span>
  );
}

function settingState(setting: SettingCheck) {
  if (setting.problem) return { ok: false, label: "Needs fixing" };
  if (setting.ok) return { ok: true, label: setting.optional && !process.env[setting.name]?.trim() ? "Not needed" : "Set" };
  return { ok: false, label: "Missing" };
}

export default async function AdminSetupPage() {
  await connection();
  const areas = getSetupStatus();
  const database = areas[0].ready ? await pingDatabase() : null;
  const settingsReady = areas.every((item) => item.ready);
  const allReady = settingsReady && database?.ok !== false;

  return (
    <>
      <AdminPageHeader
        title="Setup status"
        description="What the site needs from its hosting settings, and exactly what is missing. Values are never shown here."
      />

      <p
        role="status"
        className={
          allReady
            ? "rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm text-emerald-900"
            : "rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 text-sm text-amber-900"
        }
      >
        {allReady
          ? "Everything is set up. The database, admin sign-in, email codes and uploads are all ready."
          : settingsReady
            ? "All settings are present, but the site can’t reach the database. See the connection test below."
            : "Some settings are missing. Add them in Vercel → your project → Settings → Environment Variables (tick Production), then redeploy."}
      </p>

      <div className="flex flex-col gap-6">
        {areas.map((item) => {
          const missing = item.settings.filter((setting) => !setting.ok).length;
          const pingFailed = item.id === "database" && database && !database.ok;
          return (
            <section key={item.id} id={item.id} className="scroll-mt-20 rounded-xl border border-slate-200 bg-white">
              <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">{item.title}</h2>
                  {!item.ready || pingFailed ? <p className="mt-0.5 text-xs text-slate-500">Until fixed: {item.impact}</p> : null}
                </div>
                <Pill ok={item.ready && !pingFailed}>
                  {!item.ready ? `${missing} to fix` : pingFailed ? "Can’t connect" : "Ready"}
                </Pill>
              </header>
              <ul className="divide-y divide-slate-100">
                {item.settings.map((setting) => {
                  const state = settingState(setting);
                  return (
                    <li key={setting.name} className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2 px-5 py-3.5">
                      <div className="min-w-0 flex-1 basis-80">
                        <p className="font-mono text-[13px] font-medium text-slate-900">{setting.name}</p>
                        <p className="mt-0.5 text-sm text-slate-600">{setting.purpose}</p>
                        {!state.ok ? (
                          <p className="mt-1 text-xs text-slate-500">
                            {setting.problem ? <span className="font-medium text-amber-800">{setting.problem}. </span> : null}
                            Where to get it: {setting.where}
                          </p>
                        ) : null}
                      </div>
                      <Pill ok={state.ok}>{state.label}</Pill>
                    </li>
                  );
                })}
                {item.id === "database" && database ? (
                  <li className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2 px-5 py-3.5">
                    <div className="min-w-0 flex-1 basis-80">
                      <p className="text-sm font-medium text-slate-900">Connection test</p>
                      <p className="mt-0.5 text-sm text-slate-600">
                        {database.ok ? "The site reached the database just now." : database.reason}
                      </p>
                    </div>
                    <Pill ok={database.ok}>{database.ok ? "Connected" : "Failed"}</Pill>
                  </li>
                ) : null}
              </ul>
            </section>
          );
        })}
      </div>

      <p className="text-xs text-slate-500">
        Changed a setting? Vercel only picks it up after a redeploy: Deployments → latest → ⋯ → Redeploy. Then reload this page.
      </p>
    </>
  );
}
