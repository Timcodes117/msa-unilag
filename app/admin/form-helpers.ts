export type ContentActionState = { error: string | null };
export type Intent = "draft" | "publish" | "unpublish";

export function text(form: FormData, name: string) {
  return String(form.get(name) ?? "").trim();
}

export function intentOf(form: FormData): Intent {
  const value = text(form, "intent");
  if (value === "publish" || value === "unpublish" || value === "draft") return value;
  return "draft";
}

export function statusOf(intent: Intent) {
  return intent === "publish" ? "published" : "draft";
}

export function newId() {
  return crypto.randomUUID();
}

export function stamp(existing?: { createdAt: string }) {
  const now = new Date().toISOString();
  return {
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
}

export function isNextControlFlow(error: unknown) {
  return Boolean(
    error &&
      typeof error === "object" &&
      "digest" in error &&
      typeof error.digest === "string" &&
      error.digest.startsWith("NEXT_"),
  );
}

export function fail(error: unknown, fallback: string): ContentActionState {
  if (isNextControlFlow(error)) throw error;
  return { error: error instanceof Error ? error.message : fallback };
}

export function numberFrom(form: FormData, name: string) {
  const raw = text(form, name);
  if (!raw) return undefined;
  const value = Number(raw);
  return Number.isFinite(value) ? value : undefined;
}

export function telFromPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length === 11) return `tel:+234${digits.slice(1)}`;
  if (digits.startsWith("234")) return `tel:+${digits}`;
  return phone ? `tel:${phone}` : null;
}
