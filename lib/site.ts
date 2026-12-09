export const site = {
  name: "Management Students Association",
  shortName: "MSA UNILAG",
  institution: "Faculty of Management Sciences, University of Lagos",
  description:
    "The official website of the Management Students Association (MSA) of the Faculty of Management Sciences, University of Lagos.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://msaunilag.ng",
  contact: {
    email: "msaunilag22@gmail.com" as string | null,
    phone: "07086886198" as string | null,
    tel: "tel:+2347086886198" as string | null,
    address: "Faculty of Management Sciences, University of Lagos, Akoka, Yaba, Lagos" as string | null,
  },
  socials: [
    { label: "X", href: "https://x.com/msaunilag" },
    { label: "Instagram", href: "https://www.instagram.com/msaunilag/" },
    { label: "TikTok", href: "https://www.tiktok.com/@msaunilag" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/msaunilag" },
  ] as { label: string; href: string }[],
  video: {
    title: "Faculty of Management Sciences annual academic conference",
    youtubeId: "2Y3ZG-E4hvo",
  },
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31713.08463248869!2d3.3663718142825054!3d6.5045161952516795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8d24c04d3e75%3A0x7347f1a6be13e004!2sUniversity%20of%20Lagos!5e0!3m2!1sen!2sng!4v1792184150148!5m2!1sen!2sng",
};

export type NavLink = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href?: string; children?: NavLink[] };

/** One-row header. Deeper pages stay in the menus and the footer. */
export const headerNav: NavGroup[] = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About MSA", href: "/about" },
      { label: "Associations", href: "/associations" },
      { label: "Constitution", href: "/constitution" },
    ],
  },
  {
    label: "News",
    href: "/news",
    children: [
      { label: "Announcements", href: "/news" },
      { label: "Blog", href: "/blog" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  { label: "Events", href: "/events" },
  { label: "Leadership", href: "/leadership" },
];

export const mainNav: NavGroup[] = [
  {
    label: "About",
    children: [
      { label: "About MSA", href: "/about", description: "Who we are, and what we do for management students." },
      { label: "Leadership", href: "/leadership", description: "The current executive council for this session." },
      { label: "Associations", href: "/associations", description: "Departmental bodies across the faculty." },
      { label: "Constitution", href: "/constitution", description: "The governing document of the association." },
    ],
  },
  {
    label: "Updates",
    children: [
      { label: "News & Announcements", href: "/news", description: "Official notices from MSA." },
      { label: "Blog", href: "/blog", description: "Longer reads from the editorial desk." },
      { label: "Events", href: "/events", description: "What’s coming up, and what has already happened." },
      { label: "Gallery", href: "/gallery", description: "Photos from programmes and campus life." },
    ],
  },
  {
    label: "Resources",
    children: [
      { label: "Past Questions", href: "/past-questions", description: "Course materials by year, and past papers by level." },
      { label: "CGPA Calculator", href: "/cgpa-calculator", description: "Semester GPA and cumulative CGPA, free to use." },
    ],
  },
  { label: "Sponsors", href: "/sponsors" },
];

export type AdminNavGroup = { label: string | null; items: NavLink[] };

/** The admin sidebar, grouped by what editors are trying to do. */
export const adminNavGroups: AdminNavGroup[] = [
  { label: null, items: [{ label: "Overview", href: "/admin" }] },
  {
    label: "Publish",
    items: [
      { label: "News", href: "/admin/news" },
      { label: "Comments", href: "/admin/comments" },
      { label: "Blog", href: "/admin/blog" },
      { label: "Events", href: "/admin/events" },
      { label: "Gallery", href: "/admin/gallery" },
    ],
  },
  {
    label: "People & resources",
    items: [
      { label: "Leadership", href: "/admin/leadership" },
      { label: "Associations", href: "/admin/associations" },
      { label: "Sponsors", href: "/admin/sponsors" },
      { label: "Past Questions", href: "/admin/past-questions" },
      { label: "Academic Resources", href: "/admin/resources" },
    ],
  },
  {
    label: "Site",
    items: [
      { label: "Pages", href: "/admin/pages" },
      { label: "Settings", href: "/admin/settings" },
      { label: "Users", href: "/admin/users" },
      { label: "Activity", href: "/admin/activity" },
      { label: "Setup status", href: "/admin/setup" },
    ],
  },
];

export const adminNav: NavLink[] = adminNavGroups.flatMap((group) => group.items);
