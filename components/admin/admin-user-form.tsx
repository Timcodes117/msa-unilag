"use client";

import { useActionState } from "react";
import { deleteAdminAccount, saveAdminAccount, type ContentActionState } from "@/app/admin/catalog-actions";
import type { AdminAccount } from "@/lib/types";
import { fieldClass } from "@/lib/utils";
import { DeleteContentButton } from "./delete-content-button";
import { EditorActions } from "./editor-actions";
import { EditorCard, Field } from "./editor-field";

const initial: ContentActionState = { error: null };

export function AdminUserForm({ item }: { item?: AdminAccount }) {
  const [state, action, pending] = useActionState(saveAdminAccount, initial);

  return (
    <div className="space-y-6">
      <form action={action} className="space-y-6">
        {item ? <input type="hidden" name="id" value={item.id} /> : null}
        <EditorCard>
          <Field label="Name">
            <input name="name" required defaultValue={item?.name} className={fieldClass} />
          </Field>
          <Field label="Email">
            <input name="email" type="email" required defaultValue={item?.email} className={fieldClass} />
          </Field>
          <Field label="Access level">
            <select name="role" defaultValue={item?.role ?? "content"} className={fieldClass}>
              <option value="super">Super Admin — full dashboard and accounts</option>
              <option value="content">Content Admin — news, blog, events, pages, gallery, sponsors</option>
              <option value="academic">Academic Admin — past questions and academic resources</option>
            </select>
          </Field>
          <Field label="Status">
            <select name="status" defaultValue={item?.status ?? "active"} className={fieldClass}>
              <option value="active">Active</option>
              <option value="deactivated">Deactivated</option>
            </select>
          </Field>
          <p className="text-xs text-slate-500">
            Sign-in still uses the shared admin password until per-user accounts are connected.
            Roles are recorded here so they can be enforced in that integration.
          </p>
        </EditorCard>
        <EditorCard>
          <EditorActions pending={pending} simple error={state.error} />
        </EditorCard>
      </form>
      {item ? (
        <DeleteContentButton action={deleteAdminAccount.bind(null, item.id)} label="this administrator" />
      ) : null}
    </div>
  );
}
