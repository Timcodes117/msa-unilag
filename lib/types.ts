export type Status = "draft" | "published";

type Publishable = {
  id: string;
  slug: string;
  status: Status;
  createdAt: string;
  updatedAt: string;
};

/** Body text uses blank lines between paragraphs until a rich-text format is chosen. */
export type Announcement = Publishable & {
  title: string;
  summary: string;
  body: string;
  publishedAt: string;
  pinned?: boolean;
  image?: { src: string; alt: string; className?: string };
  links?: { label: string; href: string }[];
};

/** Guest comment on a news post. No account is required. */
export type NewsComment = {
  id: string;
  slug: string;
  /** Set on a reply: the top-level comment it belongs under. Replies are one level deep. */
  parentId?: string;
  /** On a reply: the name of the person it answers, which may be another reply in the thread. */
  replyToName?: string;
  name: string;
  message: string;
  createdAt: string;
};

export type BlogPost = Publishable & {
  title: string;
  excerpt: string;
  body: string;
  author: string;
  publishedAt: string;
  coverImage?: string;
};

export type MsaEvent = Publishable & {
  title: string;
  summary: string;
  body: string;
  startsAt?: string;
  endsAt?: string;
  location?: string;
  image?: { src: string; alt: string; className?: string };
};

export type Executive = {
  id: string;
  name: string;
  position: string;
  /** Lower numbers are listed first. */
  order: number;
  department?: string;
  /** Session the student entered at `entryLevel`, e.g. "2022/2023". */
  admissionSession?: string;
  entryLevel?: number;
  /** Set when a student repeats, defers, or otherwise progresses differently. */
  levelOverride?: number;
  bio?: string;
  photo?: string;
  photoPosition?: string;
};

export type Association = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  photo?: string;
  photoPosition?: string;
  /** The association's own site, when it has one. */
  website?: string;
};

export type GalleryKind = "image" | "video";
export type GallerySource = { type: "upload"; src: string } | { type: "drive"; url: string };

/** A programme or set of photos. Visitors see an album only once it is published. */
export type GalleryAlbum = Publishable & {
  title: string;
  description?: string;
  /** The day the photos were taken, as YYYY-MM-DD. */
  takenAt?: string;
  /** The photo shown on the album card. Defaults to the first photo. */
  coverId?: string;
  /** Optional link to the full set on Google Drive. */
  driveUrl?: string;
  /** Optional YouTube or Google Drive link to a video of the programme. */
  videoUrl?: string;
};

/** One photo inside an album. Its album decides whether visitors see it. */
export type GalleryItem = {
  id: string;
  albumId?: string;
  /** Optional caption. Empty means the album title is used as the description. */
  title: string;
  /** Position inside the album, lowest first. */
  order?: number;
  /** Legacy: the album name before albums existed. Used once to move items into albums. */
  album?: string;
  takenAt?: string;
  kind?: GalleryKind;
  source: GallerySource | null;
  status: Status;
  createdAt?: string;
};

export type Sponsor = {
  id: string;
  name: string;
  tier?: string;
  description: string;
  website?: string;
  logo?: string;
  status: Status;
};

export type PastQuestion = {
  id: string;
  courseCode: string;
  courseTitle: string;
  level: number;
  session: string;
  semester: "First" | "Second";
  fileUrl?: string;
  /** Defaults to public. Only restrict when MSA explicitly confirms it. */
  access: "public" | "restricted";
  status: Status;
};

/** A folder of study materials for a level, such as a semester's course outlines and slides on Google Drive. */
export type AcademicResource = {
  id: string;
  title: string;
  /** Slug of the department association it belongs to; empty for faculty-wide material. */
  association?: string;
  /** 100, 200, … for one level; 0 for material that applies to every level. */
  level: number;
  /** Leave empty for material that covers the whole session. */
  semester?: "First" | "Second";
  /** Without a link, the entry is shown as a note, e.g. that resources are on their way. */
  url?: string;
  description?: string;
  order: number;
  status: Status;
};

export type InfoPage = {
  slug: "about" | "constitution";
  title: string;
  body: string | null;
  documentUrl?: string;
  updatedAt: string;
};

export type SiteSettings = {
  currentSession: string;
  contact: {
    email: string | null;
    phone: string | null;
    tel: string | null;
    address: string | null;
  };
  socials: { label: string; href: string }[];
};

export type AdminRole = "super" | "content" | "academic";

export type AdminAccount = {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  status: "active" | "deactivated";
  createdAt: string;
  updatedAt: string;
};

export type ActivityEntry = {
  id: string;
  at: string;
  summary: string;
  entity: string;
  /** Who made the change: an administrator's name, or "Shared password". */
  by?: string;
};
