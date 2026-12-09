import { fieldClass } from "@/lib/utils";
import { Field } from "./editor-field";

export function FileUrlField({
  name = "fileUrl",
  label = "File URL",
  defaultUrl = "",
  hint = "Paste a Google Drive or file link. Direct PDF upload waits on R2.",
}: {
  name?: string;
  label?: string;
  defaultUrl?: string;
  hint?: string;
}) {
  return (
    <Field label={label} hint={hint}>
      <input name={name} defaultValue={defaultUrl} placeholder="https://…" className={fieldClass} />
    </Field>
  );
}
