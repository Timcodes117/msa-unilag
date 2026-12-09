"use client";

import { useActionState } from "react";
import { saveSettings, type ContentActionState } from "@/app/admin/catalog-actions";
import type { SiteSettings } from "@/lib/types";
import { fieldClass, textareaClass } from "@/lib/utils";
import { EditorActions } from "./editor-actions";
import { EditorCard, Field } from "./editor-field";
import { LinksField } from "./links-field";

const initial: ContentActionState = { error: null };

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const [state, action, pending] = useActionState(saveSettings, initial);

  return (
    <form action={action} className="space-y-6">
      <EditorCard>
        <Field label="Current academic session" hint="Updating this moves every executive's displayed level forward.">
          <input
            name="currentSession"
            required
            defaultValue={settings.currentSession}
            pattern="\d{4}/\d{4}"
            placeholder="2026/2027"
            className={fieldClass}
          />
        </Field>
      </EditorCard>
      <EditorCard>
        <Field label="Official email">
          <input name="email" type="email" defaultValue={settings.contact.email ?? ""} className={fieldClass} />
        </Field>
        <Field label="Phone">
          <input name="phone" defaultValue={settings.contact.phone ?? ""} className={fieldClass} />
        </Field>
        <Field label="Address">
          <textarea name="address" rows={3} defaultValue={settings.contact.address ?? ""} className={textareaClass} />
        </Field>
      </EditorCard>
      <EditorCard>
        <LinksField
          heading="Social links"
          addLabel="Add social"
          emptyHint="X, Instagram, TikTok, LinkedIn."
          labelName="socialLabel"
          hrefName="socialHref"
          defaultLinks={settings.socials}
        />
      </EditorCard>
      <EditorCard>
        <EditorActions pending={pending} simple error={state.error} />
      </EditorCard>
    </form>
  );
}
