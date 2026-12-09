import { lagosDate } from "@/lib/datetime";

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function matchesQuery(query: string, ...values: Array<string | number | undefined | null>) {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return values.some((value) => String(value ?? "").toLowerCase().includes(needle));
}

export const fieldClass =
  "h-11 w-full rounded-2xl border border-border bg-white px-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-ink focus:ring-4 focus:ring-ink/5";

export const textareaClass =
  "min-h-[12rem] w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-ink focus:ring-4 focus:ring-ink/5";

export const pillFieldClass =
  "h-14 w-full rounded-full border-0 bg-muted px-6 text-[15px] text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:bg-white focus:ring-4 focus:ring-ink/5";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function formatPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("0")) {
    return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
  }
  if (digits.length === 13 && digits.startsWith("234")) {
    const local = digits.slice(3);
    return `+234 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`;
  }
  return phone;
}

export function formatDate(iso: string) {
  const date = lagosDate(iso);
  return `${date.getUTCDate()} ${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

export function formatEventDate(iso?: string) {
  return iso ? formatDate(iso) : "Date to be announced";
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}
