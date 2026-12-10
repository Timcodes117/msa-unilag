"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import {
  fail,
  intentOf,
  newId,
  numberFrom,
  stamp,
  statusOf,
  telFromPhone,
  text,
  type ContentActionState,
} from "@/app/admin/form-helpers";
import { requireAdmin, requireSuperAdmin } from "@/lib/auth";
import {
  deleteAcademicResourceById,
  deleteAdminAccountById,
  deleteAssociationById,
  deleteExecutiveById,
  deletePastQuestionById,
  deleteSponsorById,
  getAcademicResourceById,
  getAdminAccountById,
  getAssociationById,
  getExecutiveById,
  getInfoPageBySlug,
  getPastQuestionById,
  getSettingsRecord,
  getSponsorById,
  recordActivity,
  upsertAcademicResource,
  upsertAdminAccount,
  upsertAssociation,
  upsertExecutive,
  upsertInfoPage,
  upsertPastQuestion,
  upsertSettings,
  upsertSponsor,
} from "@/lib/data/store";
import { slugify } from "@/lib/slug";
import { adminRedirectPath } from "@/lib/urls";
import type {
  AcademicResource,
  AdminAccount,
  AdminRole,
  Association,
  Executive,
  InfoPage,
  PastQuestion,
  SiteSettings,
  Sponsor,
} from "@/lib/types";

export type { ContentActionState };

function requireName(name: string, label: string) {
  if (!name) throw new Error(`Add ${label} before saving.`);
}

export async function saveExecutive(
  _prev: ContentActionState,
  formData: FormData,
): Promise<ContentActionState> {
  await requireAdmin();
  try {
    const id = text(formData, "id") || newId();
    const existing = text(formData, "id") ? await getExecutiveById(id) : null;
    const name = text(formData, "name");
    const position = text(formData, "position");
    requireName(name, "a name");
    requireName(position, "a position");

    const item: Executive = {
      id,
      name,
      position,
      order: numberFrom(formData, "order") ?? existing?.order ?? 99,
      department: text(formData, "department") || undefined,
      admissionSession: text(formData, "admissionSession") || undefined,
      entryLevel: numberFrom(formData, "entryLevel"),
      levelOverride: numberFrom(formData, "levelOverride"),
      bio: text(formData, "bio") || undefined,
      photo: text(formData, "imageSrc") || undefined,
      photoPosition: text(formData, "photoPosition") || undefined,
    };

    await upsertExecutive(item);
    await recordActivity(`Saved executive: ${item.name}`, "leadership");
    updateTag("leadership");
    redirect(adminRedirectPath(`/admin/leadership/${item.id}?saved=1`));
  } catch (error) {
    return fail(error, "Could not save this executive.");
  }
}

export async function deleteExecutive(id: string) {
  await requireAdmin();
  await deleteExecutiveById(id);
  await recordActivity("Removed an executive", "leadership");
  updateTag("leadership");
  redirect(adminRedirectPath("/admin/leadership"));
}

export async function saveSettings(
  _prev: ContentActionState,
  formData: FormData,
): Promise<ContentActionState> {
  await requireAdmin();
  try {
    const currentSession = text(formData, "currentSession");
    if (!/^\d{4}\/\d{4}$/.test(currentSession)) {
      throw new Error("Use a session like 2026/2027.");
    }
    const existing = await getSettingsRecord();
    const labels = formData.getAll("socialLabel").map((value) => String(value).trim());
    const hrefs = formData.getAll("socialHref").map((value) => String(value).trim());
    const socials = labels
      .map((label, index) => ({ label, href: hrefs[index] ?? "" }))
      .filter((row) => row.label && row.href);

    const phone = text(formData, "phone") || null;
    const item: SiteSettings = {
      currentSession,
      contact: {
        email: text(formData, "email") || null,
        phone,
        tel: phone ? telFromPhone(phone) : null,
        address: text(formData, "address") || null,
      },
      socials: socials.length ? socials : existing.socials,
    };

    await upsertSettings(item);
    await recordActivity(`Updated session to ${item.currentSession}`, "settings");
    updateTag("settings");
    updateTag("leadership");
    redirect(adminRedirectPath("/admin/settings?saved=1"));
  } catch (error) {
    return fail(error, "Could not save settings.");
  }
}

export async function saveAssociation(
  _prev: ContentActionState,
  formData: FormData,
): Promise<ContentActionState> {
  await requireAdmin();
  try {
    const id = text(formData, "id") || newId();
    const existing = text(formData, "id") ? await getAssociationById(id) : null;
    const name = text(formData, "name");
    requireName(name, "a name");
    const summary = text(formData, "summary");
    if (!summary) throw new Error("Add a short description.");

    const item: Association = {
      id,
      slug: slugify(text(formData, "slug") || name) || existing?.slug || slugify(name),
      name,
      summary,
      website: text(formData, "website") || undefined,
      photo: text(formData, "imageSrc") || undefined,
      photoPosition: text(formData, "photoPosition") || undefined,
    };

    await upsertAssociation(item);
    await recordActivity(`Saved association: ${item.name}`, "associations");
    updateTag("associations");
    redirect(adminRedirectPath(`/admin/associations/${item.id}?saved=1`));
  } catch (error) {
    return fail(error, "Could not save this association.");
  }
}

export async function deleteAssociation(id: string) {
  await requireAdmin();
  await deleteAssociationById(id);
  await recordActivity("Removed an association", "associations");
  updateTag("associations");
  redirect(adminRedirectPath("/admin/associations"));
}

export async function saveInfoPage(
  _prev: ContentActionState,
  formData: FormData,
): Promise<ContentActionState> {
  await requireAdmin();
  try {
    const slug = text(formData, "slug");
    if (slug !== "about" && slug !== "constitution") throw new Error("Unknown page.");
    const existing = await getInfoPageBySlug(slug);
    const title = text(formData, "title") || existing?.title || slug;
    const item: InfoPage = {
      slug,
      title,
      body: text(formData, "body") || null,
      documentUrl: text(formData, "documentUrl") || undefined,
      updatedAt: new Date().toISOString(),
    };
    await upsertInfoPage(item);
    await recordActivity(`Updated ${item.title}`, "pages");
    updateTag(`page:${slug}`);
    redirect(adminRedirectPath(`/admin/pages/${slug}?saved=1`));
  } catch (error) {
    return fail(error, "Could not save this page.");
  }
}

export async function saveSponsor(
  _prev: ContentActionState,
  formData: FormData,
): Promise<ContentActionState> {
  await requireAdmin();
  try {
    const intent = intentOf(formData);
    const id = text(formData, "id") || newId();
    const existing = text(formData, "id") ? await getSponsorById(id) : null;
    const name = text(formData, "name");
    requireName(name, "a name");
    const description = text(formData, "description");
    if (intent === "publish" && !description) throw new Error("Add a description before publishing.");

    const item: Sponsor = {
      id,
      name,
      tier: text(formData, "tier") || undefined,
      description,
      website: text(formData, "website") || undefined,
      logo: text(formData, "imageSrc") || existing?.logo,
      status: statusOf(intent),
    };

    await upsertSponsor(item);
    await recordActivity(`${intent === "publish" ? "Published" : "Saved"} sponsor: ${item.name}`, "sponsors");
    updateTag("sponsors");
    redirect(adminRedirectPath(`/admin/sponsors/${item.id}?saved=1`));
  } catch (error) {
    return fail(error, "Could not save this sponsor.");
  }
}

export async function deleteSponsor(id: string) {
  await requireAdmin();
  await deleteSponsorById(id);
  await recordActivity("Removed a sponsor", "sponsors");
  updateTag("sponsors");
  redirect(adminRedirectPath("/admin/sponsors"));
}

function isDriveLink(value: string) {
  try {
    const host = new URL(value).hostname.toLowerCase();
    return host === "drive.google.com" || host.endsWith(".drive.google.com") || host === "docs.google.com";
  } catch {
    return false;
  }
}

export async function savePastQuestion(
  _prev: ContentActionState,
  formData: FormData,
): Promise<ContentActionState> {
  await requireAdmin();
  try {
    const intent = intentOf(formData);
    const id = text(formData, "id") || newId();
    const existing = text(formData, "id") ? await getPastQuestionById(id) : null;
    const courseCode = text(formData, "courseCode");
    const courseTitle = text(formData, "courseTitle");
    const session = text(formData, "session");
    requireName(courseCode, "a course code");
    requireName(courseTitle, "a course title");
    requireName(session, "an examination session");
    const semester = text(formData, "semester") === "Second" ? "Second" : "First";
    const level = numberFrom(formData, "level") ?? existing?.level ?? 100;

    const fileUrl = text(formData, "fileUrl");
    if (fileUrl && !isDriveLink(fileUrl)) throw new Error("Paste a Google Drive link.");
    if (intent === "publish" && !fileUrl) throw new Error("Add a Google Drive link before publishing.");

    const item: PastQuestion = {
      id,
      courseCode,
      courseTitle,
      level,
      session,
      semester,
      fileUrl: fileUrl || undefined,
      access: text(formData, "access") === "restricted" ? "restricted" : "public",
      status: statusOf(intent),
    };

    await upsertPastQuestion(item);
    await recordActivity(`${intent === "publish" ? "Published" : "Saved"} past question: ${item.courseCode}`, "past-questions");
    updateTag("past-questions");
    redirect(adminRedirectPath(`/admin/past-questions/${item.id}?saved=1`));
  } catch (error) {
    return fail(error, "Could not save this past question.");
  }
}

export async function deletePastQuestion(id: string) {
  await requireAdmin();
  await deletePastQuestionById(id);
  await recordActivity("Removed a past question", "past-questions");
  updateTag("past-questions");
  redirect(adminRedirectPath("/admin/past-questions"));
}

export async function saveAdminAccount(
  _prev: ContentActionState,
  formData: FormData,
): Promise<ContentActionState> {
  const session = await requireSuperAdmin();
  try {
    const id = text(formData, "id") || newId();
    const existing = text(formData, "id") ? await getAdminAccountById(id) : null;
    const name = text(formData, "name");
    const email = text(formData, "email").toLowerCase();
    requireName(name, "a name");
    if (!email.includes("@")) throw new Error("Add a valid email.");
    const roleValue = text(formData, "role");
    const role: AdminRole =
      roleValue === "content" || roleValue === "academic" || roleValue === "super" ? roleValue : "content";

    const item: AdminAccount = {
      id,
      name,
      email,
      role,
      status: text(formData, "status") === "deactivated" ? "deactivated" : "active",
      ...stamp(existing ?? undefined),
    };

    if (session.kind === "account" && session.accountId === item.id && (item.role !== "super" || item.status !== "active")) {
      throw new Error("You can't remove your own super admin access. Ask another super admin to do it.");
    }
    await upsertAdminAccount(item);
    await recordActivity(`Saved administrator: ${item.name}`, "users");
    redirect(adminRedirectPath(`/admin/users/${item.id}?saved=1`));
  } catch (error) {
    return fail(error, "Could not save this administrator.");
  }
}

export async function deleteAdminAccount(id: string) {
  const session = await requireSuperAdmin();
  if (session.kind === "account" && session.accountId === id) {
    throw new Error("You can't remove your own account. Ask another super admin to do it.");
  }
  await deleteAdminAccountById(id);
  await recordActivity("Removed an administrator account", "users");
  redirect(adminRedirectPath("/admin/users"));
}

export async function saveAcademicResource(
  _prev: ContentActionState,
  formData: FormData,
): Promise<ContentActionState> {
  await requireAdmin();
  try {
    const intent = intentOf(formData);
    const id = text(formData, "id") || newId();
    const existing = text(formData, "id") ? await getAcademicResourceById(id) : null;
    const title = text(formData, "title");
    requireName(title, "a title");
    const url = text(formData, "url");
    if (url && !/^https:\/\//i.test(url)) throw new Error("The link should start with https://");
    const description = text(formData, "description");
    if (intent === "publish" && !url && !description) {
      throw new Error("Add a link, or a note explaining when the resources will be ready, before publishing.");
    }
    const semesterValue = text(formData, "semester");

    const item: AcademicResource = {
      id,
      title,
      association: text(formData, "association") || undefined,
      level: numberFrom(formData, "level") ?? existing?.level ?? 100,
      semester: semesterValue === "First" || semesterValue === "Second" ? semesterValue : undefined,
      url: url || undefined,
      description: description || undefined,
      order: numberFrom(formData, "order") ?? existing?.order ?? 1,
      status: statusOf(intent),
    };

    await upsertAcademicResource(item);
    await recordActivity(`${intent === "publish" ? "Published" : "Saved"} academic resource: ${item.title}`, "resources");
    updateTag("academic-resources");
    redirect(adminRedirectPath(`/admin/resources/${item.id}?saved=1`));
  } catch (error) {
    return fail(error, "Could not save this resource.");
  }
}

export async function deleteAcademicResource(id: string) {
  await requireAdmin();
  await deleteAcademicResourceById(id);
  await recordActivity("Removed an academic resource", "resources");
  updateTag("academic-resources");
  redirect(adminRedirectPath("/admin/resources"));
}
