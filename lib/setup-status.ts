import "server-only";

/*
 * What the site needs from its hosting settings. Only the presence and shape of each
 * value is checked here; values themselves never leave the server.
 */

export type SettingCheck = {
  name: string;
  purpose: string;
  where: string;
  ok: boolean;
  /** Why a value that is present still doesn't work. */
  problem?: string;
  optional?: boolean;
};

export type SetupArea = {
  id: "database" | "sign-in" | "email" | "uploads";
  title: string;
  /** What stops working while this area is incomplete. */
  impact: string;
  settings: SettingCheck[];
  ready: boolean;
};

function value(name: string) {
  return process.env[name]?.trim() ?? "";
}

function check(
  name: string,
  purpose: string,
  where: string,
  validate?: (raw: string) => string | undefined,
  optional = false,
): SettingCheck {
  const raw = value(name);
  if (!raw) return { name, purpose, where, ok: optional, optional };
  const problem = validate?.(raw);
  return { name, purpose, where, ok: !problem, problem, optional };
}

/** R2 IDs and keys are lowercase hex of a fixed length; anything else is usually the wrong value pasted in. */
function hexOf(length: number, what: string) {
  return (raw: string) =>
    new RegExp(`^[0-9a-f]{${length}}$`).test(raw)
      ? undefined
      : `Doesn't look like ${what}: expected ${length} characters of 0–9 and a–f, found ${raw.length} characters`;
}

function area(id: SetupArea["id"], title: string, impact: string, settings: SettingCheck[]): SetupArea {
  return { id, title, impact, settings, ready: settings.every((setting) => setting.ok) };
}

export function getSetupStatus(): SetupArea[] {
  return [
    area("database", "Database", "Nothing can be saved, and visitors can't post comments.", [
      check(
        "MONGODB_URI",
        "Connection string for the MongoDB database.",
        "MongoDB Atlas → your cluster → Connect → Drivers. Replace <password> with the database user's password.",
        (raw) =>
          /^mongodb(\+srv)?:\/\//.test(raw) ? undefined : "Should start with mongodb+srv:// or mongodb://",
      ),
      check(
        "MONGODB_DB_NAME",
        "Database name. Uses “msa” when left empty.",
        "Optional. Only set it if your data lives in a database with another name.",
        undefined,
        true,
      ),
    ]),
    area("sign-in", "Admin sign-in", "Nobody can sign in to the admin.", [
      check(
        "ADMIN_PASSWORD",
        "Emergency shared password, for when email sign-in is down. Changes made with it are logged as “Shared password”.",
        "Choose a strong password and give it only to the people who look after the site.",
      ),
      check(
        "SESSION_SECRET",
        "Random key that keeps admins signed in securely.",
        "Any random text of 32+ characters, e.g. from a password generator.",
        (raw) => (raw.length < 32 ? `Too short: ${raw.length} characters, needs at least 32` : undefined),
      ),
    ]),
    area(
      "email",
      "Email sign-in codes",
      "Administrators can't sign in with a code sent to their email; only the shared password works.",
      [
        check(
          "RESEND_API_KEY",
          "Key for sending sign-in codes by email through Resend.",
          "resend.com → API Keys → Create API key with “Sending access”. It starts with re_.",
          (raw) => (raw.startsWith("re_") ? undefined : "Doesn't look like a Resend key: it should start with re_"),
        ),
        check(
          "EMAIL_FROM",
          "Who the codes come from, on a domain verified in Resend.",
          "e.g. MSA UNILAG Admin <admin@msaunilag.ng>. Verify msaunilag.ng under Resend → Domains first.",
          (raw) => (/^([^<>]+<)?[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+>?$/.test(raw) ? undefined : "Should be an email address, optionally with a name: Name <admin@msaunilag.ng>"),
        ),
      ],
    ),
    area("uploads", "Photo and file uploads", "Admins can't upload photos or files; pasting a link still works.", [
      check(
        "R2_ACCOUNT_ID",
        "Your Cloudflare account ID.",
        "Cloudflare → R2 → Overview, “Account ID” on the right. It's also in your dashboard address.",
        hexOf(32, "an account ID"),
      ),
      check(
        "R2_ACCESS_KEY_ID",
        "Key for uploading to the bucket.",
        "Cloudflare → R2 → Manage API tokens → Create token with “Object Read & Write” on the bucket. Use the S3 “Access Key ID”, not the “Token value”.",
        hexOf(32, "an Access Key ID"),
      ),
      check(
        "R2_SECRET_ACCESS_KEY",
        "Secret that goes with the access key.",
        "Shown once, together with the Access Key ID, when the token is created: the S3 “Secret Access Key”.",
        hexOf(64, "a Secret Access Key"),
      ),
      check("R2_BUCKET_NAME", "Name of the storage bucket.", "Cloudflare → R2 → the bucket's name, e.g. msa-unilag."),
      check(
        "R2_PUBLIC_BASE_URL",
        "Public address photos are served from.",
        "Bucket → Settings → Public access: connect a custom domain or enable the r2.dev URL, then paste it.",
        (raw) => (/^https:\/\//.test(raw) ? undefined : "Should be a full address starting with https://"),
      ),
    ]),
  ];
}

/** Names of required settings that are missing or invalid, across every area. */
export function missingSettings(areas = getSetupStatus()) {
  return areas.flatMap((item) => item.settings.filter((setting) => !setting.ok).map((setting) => setting.name));
}
