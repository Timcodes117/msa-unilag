import type {
  ActivityEntry,
  AdminAccount,
  Announcement,
  Association,
  BlogPost,
  Executive,
  GalleryAlbum,
  GalleryItem,
  InfoPage,
  MsaEvent,
  PastQuestion,
  SiteSettings,
  Sponsor,
  AcademicResource,
} from "@/lib/types";
import { site } from "@/lib/site";

/*
 * Launch content. On first connection the store copies these into empty Atlas collections;
 * after that the admin dashboard is the source of truth and this file is not read again.
 * Only real MSA content belongs here.
 */

const stamp = { createdAt: "2026-10-01T09:00:00.000Z", updatedAt: "2026-10-01T09:00:00.000Z" };

export const settings: SiteSettings = {
  currentSession: "2026/2027",
  contact: { ...site.contact },
  socials: [...site.socials],
};

export const adminAccounts: AdminAccount[] = [];
export const activity: ActivityEntry[] = [];

export const announcements: Announcement[] = [
  {
    id: "ann-iddera",
    slug: "msa-partners-with-iddera",
    status: "published",
    title: "MSA partners with Iddera to support student health and hygiene",
    summary:
      "The association has partnered with Iddera, a digital healthcare and primary care platform, to support the welfare of students in the faculty.",
    body: `At MSA, we have decided to prioritize the health, safety, hygiene, and overall well-being of the students and the faculty at large.

In line with this commitment, the association remains pleased to announce its partnership with Iddera, a digital healthcare and primary care platform available on the App Store and Play Store, to support the welfare of students of our faculty.

Through this partnership, Iddera has been able to support MSA with a first aid box to support basic first-aid needs, alongside toilet essentials and dispensers to promote better hygiene for MSAites.

We are grateful to Iddera for partnering with us in this effort and for supporting our commitment to the health and well-being of MSAites.

Abigael, MSA Public Relations Officer. Team Biznexus 26/27.`,
    publishedAt: "2026-10-21T09:00:00.000Z",
    pinned: true,
    image: {
      src: "/iddera.webp",
      alt: "MSA partnership announcement with Iddera",
    },
    links: [
      { label: "Instagram", href: "https://www.instagram.com/p/Dem4sMbjT88/" },
      { label: "TikTok", href: "https://vt.tiktok.com/ZSgjPoNTs/" },
      { label: "Iddera", href: "https://www.iddera.com/" },
    ],
    createdAt: "2026-10-21T09:00:00.000Z",
    updatedAt: "2026-10-21T09:00:00.000Z",
  },
  {
    id: "ann-welcome-back",
    slug: "welcome-back-to-campus",
    status: "published",
    title: "Welcome back to campus, MSA’ites",
    summary:
      "The Management Students’ Association wishes all MSA’ites a successful resumption and an outstanding semester ahead.",
    body: `Welcome back to campus, MSA’ites.

The Management Students’ Association wishes all MSA’ites a successful resumption and an outstanding semester ahead.

As we step into a new semester, may it bring growth, success, exciting experiences, and countless wins for us all.

Here’s to a semester of growth, progress, and success. Welcome back!

Abigael, MSA Public Relations Officer. Team Biznexus 26/27.`,
    publishedAt: "2026-10-19T09:00:00.000Z",
    image: {
      src: "/news/welcome-back-to-campus.jpg",
      alt: "MSA welcome back to campus graphic",
    },
    links: [
      { label: "Instagram", href: "https://www.instagram.com/p/Deqy4ketu3r/" },
      { label: "TikTok", href: "https://vt.tiktok.com/ZSghkL5Ru/" },
      { label: "LinkedIn", href: "https://lnkd.in/p/e4e9VN7C" },
    ],
    createdAt: "2026-10-19T09:00:00.000Z",
    updatedAt: "2026-10-19T09:00:00.000Z",
  },
  {
    id: "ann-president-memo",
    slug: "welcome-memo-from-the-president",
    status: "published",
    title: "Welcome memo from the President",
    summary:
      "A welcome memo from the President of the Management Students’ Association. Take a moment to digest and reflect on the piece.",
    body: `Dear MSAites,

A welcome memo from the President, Management Students’ Association (MSA).

Take a moment to digest and reflect on the well-crafted piece by the President.

Together, we’d build a greater and better MSA.

Happy resumption, and welcome to a new level.

As we begin this new phase, I want to sincerely appreciate every MSAite for your unwavering support, patience, and cooperation.

I encourage us all to remain positive, cooperative, and supportive, and to stay committed to building the MSA we all desire. I also encourage everyone to attend classes regularly, respect our lecturers, and maintain orderliness. While academic excellence remains a priority, I urge you to get involved in extracurricular activities, create great memories, build meaningful connections, and make this session a worthwhile one.

This administration remains committed to organizing quality academic, studentpreneurship, social, and environmental events while creating meaningful opportunities for all students.

For student support and enquiries, the MSA Executive Office is strictly designated for complaints, enquiries, guidance, reports, and related matters—not relaxation. The office is open on weekdays from 10:00 AM to 5:00 PM. Feedback will be communicated as promptly as possible through the Head of Publicity, Class Representatives, or other appropriate channels.

Once again, I wish every MSAite a productive, fulfilling, and successful session.

A greater and better faculty starts with our collective responsibility. Thank you!

Alimi Temitope, President, Management Students’ Association. 2026/2027 Session.

Abigael, MSA Public Relations Officer. Team Biznexus 26/27.`,
    publishedAt: "2026-10-20T09:00:00.000Z",
    image: {
      src: "/news/president-welcome-memo.png",
      alt: "Welcome memo from MSA President Alimi Temitope",
      className: "aspect-[3/4]",
    },
    createdAt: "2026-10-20T09:00:00.000Z",
    updatedAt: "2026-10-20T09:00:00.000Z",
  },
  {
    id: "ann-champions-league",
    slug: "msa-champions-league-is-coming",
    status: "published",
    title: "MSA Champions League is coming",
    summary:
      "Get ready for the usual MSA Champions League — buy a team, make transfers and compete against other team owners. Date to be announced.",
    body: `MSA Champions League is coming.

Get ready for the usual MSA Champions League — buy a team, make transfers and compete against other team owners.

Stay prepared. The MSA UCL battle is coming.

Date to be announced.

Abigael, MSA Public Relations Officer. Toyin, MSA Sport Secretary 26/27.`,
    publishedAt: "2026-10-21T10:00:00.000Z",
    image: {
      src: "/news/msa-champions-league.jpg",
      alt: "MSA Champions League — date to be announced",
      className: "aspect-[3/4]",
    },
    links: [
      { label: "Instagram", href: "https://shorturl.at/N3TsF" },
      { label: "TikTok", href: "https://vt.tiktok.com/ZSb453Cur/" },
      { label: "LinkedIn", href: "https://shorturl.at/Jtz7W" },
    ],
    createdAt: "2026-10-21T10:00:00.000Z",
    updatedAt: "2026-10-21T10:00:00.000Z",
  },
];

export const blogPosts: BlogPost[] = [];

export const events: MsaEvent[] = [
  {
    id: "event-ucl",
    slug: "msa-champions-league",
    status: "published",
    title: "MSA Champions League",
    summary: "Buy a team, make transfers and compete against other team owners. Date to be announced.",
    body: `Get ready for the usual MSA Champions League — buy a team, make transfers and compete against other team owners.

Stay prepared. The MSA UCL battle is coming.

Date to be announced.

Abigael, MSA Public Relations Officer. Toyin, MSA Sport Secretary 26/27.`,
    image: {
      src: "/news/msa-champions-league.jpg",
      alt: "MSA Champions League — date to be announced",
      className: "aspect-[3/4]",
    },
    createdAt: "2026-10-21T10:00:00.000Z",
    updatedAt: "2026-10-21T10:00:00.000Z",
  },
];

export const executives: Executive[] = [
  {
    id: "exec-1",
    name: "Alimi Temitope",
    position: "President",
    order: 1,
    department: "Actuarial Science",
    admissionSession: "2022/2023",
    entryLevel: 100,
    levelOverride: 400,
    bio: `Gado, as he is popularly known, is a 400-level student of Actuarial Science. He served as Class Governor during his first two years and later as Assistant General Secretary of the Management Students’ Association (MSA) in his third year.

Throughout his academic journey, he has received several awards in recognition of his contributions to leadership, including MSA Governor of the Year (twice) and Assistant General Secretary of the Year, alongside other recognitions in different fields.

Beyond academics, Gado has actively participated in extracurricular activities, particularly sports, where he pioneered the organisation of the first-ever MSA Sophomore Cup.

He is passionate about leadership, student development, and creating meaningful opportunities that positively impact the student community.`,
    photo: "/excos/AU2A1225.JPG",
  },
  {
    id: "exec-2",
    name: "Lawrence Odion Omorodion",
    position: "Vice President",
    order: 2,
    department: "Business Administration",
    levelOverride: 400,
    bio: "Lawrence Omorodion is a first-class Business Administration student with a strong interest in Management Consulting and wealth management. Over the course of his academic journey, he has built a proven track record of leadership, serving as Class Governor for two consecutive years, later as Treasurer of the Management Students' Association (MSA), and now as Vice President of MSA, where he continues to drive initiatives to represent the interests of the entire faculty. Beyond his academic and leadership achievements, Lawrence is deeply passionate about mentoring others, particularly on career development, leadership, and personal growth.",
    photo: "/excos/AU2A1180.JPG",
  },
  {
    id: "exec-3",
    name: "Oguchi Divine",
    position: "General Secretary",
    order: 3,
    department: "Accounting",
    levelOverride: 400,
    bio: "Oguchi Divine is a 400-level Accounting student at the University of Lagos and currently serves as the General Secretary of MSA. He is passionate about leadership, accountability, and creating meaningful opportunities for students. He is committed to effective administration and making a positive impact in the faculty.",
    photo: "/excos/AU2A1228.JPG",
    photoPosition: "50% 18%",
  },
  {
    id: "exec-4",
    name: "Komolafe Pelumi",
    position: "Assistant General Secretary",
    order: 4,
    department: "Business Administration",
    levelOverride: 300,
    bio: "Komolafe Oluwapelumi Michael, popularly known as Komo, is a young and motion-inclined individual with a strong passion for leadership and effective representation. Committed to leading with purpose, serving with dedication, and creating meaningful opportunities for the student community, he believes in making a positive and lasting impact through purposeful leadership.",
    photo: "/excos/AU2A1324.JPG",
  },
  {
    id: "exec-5",
    name: "Oyetunde Emmanuel",
    position: "Financial Secretary",
    order: 5,
    department: "Business Administration",
    levelOverride: 400,
    bio: "Oyetunde Emmanuel Obaloluwa is a Business Administration student at the University of Lagos with a strong interest in Business Management. He currently serves as the Financial Secretary of the Management Students’ Association (MSA) for the 2026/2027 session. A passionate student leader, he pioneered the first-ever BSA Marathon as Sports Secretary of the Business Administration Students’ Association. Beyond academics and leadership, he works as an Executive Assistant and is passionate about personal development, organizational excellence, and creating meaningful impact.",
    photo: "/excos/AU2A1151.JPG",
  },
  {
    id: "exec-6",
    name: "Omotayo Michael Oluwafemi",
    position: "Treasurer",
    order: 6,
    department: "Accounting",
    levelOverride: 300,
    bio: "Popularly known as PREZIDOX, he served as Class Governor for two years. Currently serving as the Treasurer of MSA, he is passionate about financial transparency, accountability, and creating systems that foster student growth and development.",
    photo: "/excos/AU2A1192.JPG",
  },
  {
    id: "exec-7",
    name: "Yusuf Fathiah Olaoluwa",
    position: "Welfare Secretary",
    order: 7,
    department: "Insurance",
    levelOverride: 400,
    bio: "Fathiah Yusuf Olaoluwa, mostly called Lolade_Bakes because she is a baker. A 400-level Insurance student serving as the current Welfare Secretary of MSA. Aimed at supporting others, making sure everyone feels cared for, and committed to making a difference in the faculty.",
    photo: "/excos/divine.jpeg",
    photoPosition: "50% 12%",
  },
  {
    id: "exec-8",
    name: "Awoyemi Olatunji",
    position: "Social Director",
    order: 8,
    department: "Insurance",
    levelOverride: 400,
    bio: "Popularly known as Teejay. Currently serving as the Social Secretary of MSA, passionate about creating engaging experiences, fostering student interaction, and making campus life more vibrant and inclusive. Committed to organizing memorable events and initiatives that bring students together and strengthen the MSA community.",
    photo: "/excos/AU2A1338.JPG",
    photoPosition: "50% 8%",
  },
  {
    id: "exec-9",
    name: "Falola Toyin",
    position: "Sport Secretary",
    order: 9,
    department: "Actuarial Science",
    levelOverride: 400,
    bio: "Falola Toyin Abiodun, popularly known as Skippo, is a 400-level Actuarial Science student at the University of Lagos and currently serves as the Sport Secretary of MSA. He is passionate about leadership and sport activities and always committed to his duty.",
    photo: "/excos/AU2A1203.JPG",
    photoPosition: "50% 8%",
  },
  {
    id: "exec-10",
    name: "Sodade Abigael",
    position: "Public Relations Officer",
    order: 10,
    department: "Accounting",
    levelOverride: 400,
    bio: "Sodade Damilola Abigael, a 400-level Accounting student currently serving as the Public Relations Officer (PRO) of MSA. Passionate about leadership, communication, and student engagement, she is committed to fostering meaningful connections, amplifying student voices, and creating opportunities that positively impact the MSA community.",
    photo: "/excos/AU2A1267.JPG",
  },
];

export const associations: Association[] = [
  {
    id: "assoc-asisa",
    slug: "asisa",
    name: "ASISA",
    summary: "The student association for Actuarial Science and Insurance.",
    photo: "/association/asisa.jpeg",
    photoPosition: "50% 42%",
  },
  {
    id: "assoc-antas",
    slug: "antas",
    name: "ANTAS",
    summary: "The student association for the Department of Taxation.",
    photo: "/association/antas.jpeg",
    photoPosition: "50% 42%",
  },
  {
    id: "assoc-bsa",
    slug: "bsa",
    name: "BSA",
    summary: "Business Students Association. Students of the Department of Business Administration.",
    website: "https://www.bsaunilag.com/",
    photo: "/association/BSA.jpeg",
    photoPosition: "50% 42%",
  },
  {
    id: "assoc-erhrmsa",
    slug: "erhrmsa",
    name: "ERHRMSA",
    summary: "The student association for Employment Relations and Human Resource Management.",
    photo: "/association/ERHRM.jpeg",
    photoPosition: "50% 42%",
  },
  {
    id: "assoc-finsa",
    slug: "finsa",
    name: "FINSA",
    summary: "Finance Students Association. Students of the Department of Finance.",
    website: "https://www.finsa-unilag.com/",
    photo: "/association/finance.jpeg",
    photoPosition: "50% 42%",
  },
  {
    id: "assoc-nuasa",
    slug: "nuasa",
    name: "NUASA",
    summary: "The student association for the Department of Accounting.",
    photo: "/association/accounting.png",
    photoPosition: "50% 42%",
  },
];

const seedGalleryItems: GalleryItem[] = [
  {
    id: "photo-iddera",
    title: "MSA × Iddera partnership",
    album: "Partnerships",
    source: { type: "upload", src: "/news/iddera-partnership.jpg" },
    status: "published",
  },
  {
    id: "photo-champions-league",
    title: "MSA Champions League",
    album: "MSA graphics",
    source: { type: "upload", src: "/news/msa-champions-league.jpg" },
    status: "published",
  },
  {
    id: "photo-president-memo",
    title: "Welcome memo from the President",
    album: "MSA graphics",
    source: { type: "upload", src: "/news/president-welcome-memo.png" },
    status: "published",
  },
  {
    id: "photo-welcome-back",
    title: "Welcome back on campus",
    album: "MSA graphics",
    source: { type: "upload", src: "/news/welcome-back-to-campus.jpg" },
    status: "published",
  },
  {
    id: "photo-brand-1",
    title: "Best of luck in your exams",
    album: "MSA graphics",
    source: { type: "upload", src: "/brand/exam-luck.png" },
    status: "published",
  },
  {
    id: "photo-brand-2",
    title: "Meet your executives — Public Relations Officer",
    album: "MSA graphics",
    source: { type: "upload", src: "/brand/meet-executives.png" },
    status: "published",
  },
  {
    id: "photo-campus-senate",
    title: "Senate House, University of Lagos",
    album: "Campus",
    source: { type: "upload", src: "/campus/senate-house.jpg" },
    status: "published",
  },
  {
    id: "photo-campus-gate",
    title: "University of Lagos main gate",
    album: "Campus",
    source: { type: "upload", src: "/campus/unilag-gate.jpg" },
    status: "published",
  },
];

export const galleryAlbums: GalleryAlbum[] = [
  {
    id: "album-partnerships",
    slug: "partnerships",
    title: "Partnerships",
    description: "Organisations working with MSA for students.",
    coverId: "photo-iddera",
    status: "published",
    ...stamp,
  },
  {
    id: "album-msa-graphics",
    slug: "msa-graphics",
    title: "MSA graphics",
    description: "Notices and campaign graphics from the executive council.",
    coverId: "photo-welcome-back",
    status: "published",
    ...stamp,
  },
  {
    id: "album-campus",
    slug: "campus",
    title: "Campus",
    description: "The University of Lagos, Akoka.",
    coverId: "photo-campus-senate",
    status: "published",
    ...stamp,
  },
];

const albumIdByName = new Map(galleryAlbums.map((album) => [album.title, album.id]));

export const galleryItems: GalleryItem[] = seedGalleryItems.map((item, order) => ({
  ...item,
  albumId: albumIdByName.get(item.album ?? ""),
  order,
}));

export const sponsors: Sponsor[] = [
  {
    id: "sponsor-iddera",
    name: "Iddera",
    tier: "Partner",
    description:
      "A digital healthcare and primary care platform available on the App Store and Play Store. Iddera has partnered with MSA to support student welfare, including a first-aid box, toilet essentials and dispensers for MSAites.",
    website: "https://www.iddera.com/",
    status: "published",
  },
];

export const pastQuestions: PastQuestion[] = [];

/** Folder IDs in the faculty drive (Year > department > Material / PQ). Empty folders are left out. */
export const facultyDriveUrl = "https://drive.google.com/drive/folders/1AzCyRy92OBOc3wtL2eKSn3AY3hGNzcwA";

const folder = (id: string) => `https://drive.google.com/drive/folders/${id}`;

/** The faculty-wide drive, each department's folders by year, and each association's own drive. */
export const academicResources: AcademicResource[] = [
  {
    id: "resources-erhrm-all",
    title: "MSA Academic Resources Drive",
    level: 0,
    url: facultyDriveUrl,
    description: "Every year and department in one place: course materials and past questions for both semesters.",
    order: 0,
    status: "published",
  },
  {
    id: "drive-100-asisa-materials",
    title: "Course materials",
    association: "asisa",
    level: 100,
    url: folder("1ljzVqaSI5veOnOhzqIA7SAzf1BStiwqU"),
    description: "ACC 101, ACS 101, AMS 101, AMS 103, BUA 101, ECO 101, FIN 101 and INS 101.",
    order: 1,
    status: "published",
  },
  {
    id: "drive-100-asisa-pq",
    title: "Past questions",
    association: "asisa",
    level: 100,
    url: folder("1EXzlv4hq3TLxAJ7v4NTP0kJ1mnl53uYo"),
    description: "Papers for each first-year course, with INS 101 study notes.",
    order: 2,
    status: "published",
  },
  {
    id: "drive-100-bsa-materials",
    title: "Course materials",
    association: "bsa",
    level: 100,
    url: folder("1kZSttNrautK5rq1BSF-7qYD0plGRhNjJ"),
    description: "CCMAS materials for both semesters.",
    order: 1,
    status: "published",
  },
  {
    id: "drive-100-erhrmsa-materials",
    title: "Course materials",
    association: "erhrmsa",
    level: 100,
    url: folder("15MZSYrp9zQC-4SGfZe86V66GRnaQcM1B"),
    description: "AMS, BUA, EHR, GST and INS courses.",
    order: 1,
    status: "published",
  },
  {
    id: "drive-100-erhrmsa-pq",
    title: "Past questions",
    association: "erhrmsa",
    level: 100,
    url: folder("12vO1Dho3tvvmP-D3f_Xf2uht5fYpK8mE"),
    description: "GST 111, combined.",
    order: 2,
    status: "published",
  },
  {
    id: "drive-100-nuasa-materials",
    title: "Course materials",
    association: "nuasa",
    level: 100,
    url: folder("1bhNE-pBX6PlDGjhyYmRz3DWy9bxTemcE"),
    description: "First and second semester.",
    order: 1,
    status: "published",
  },
  {
    id: "drive-100-nuasa-pq",
    title: "Past questions",
    association: "nuasa",
    level: 100,
    url: folder("1YwsKGGLJRinnyChdbojDGODmisDkDDJP"),
    description: "Past questions and recall sheets.",
    order: 2,
    status: "published",
  },
  {
    id: "drive-100-antas-materials",
    title: "Course materials",
    association: "antas",
    level: 100,
    url: folder("1iefgr4V9B99OnrTqChh-QDCh4znaNMjp"),
    description: "First and second semester.",
    order: 1,
    status: "published",
  },
  {
    id: "drive-200-asisa-materials",
    title: "Course materials",
    association: "asisa",
    level: 200,
    url: folder("1E7cM6JSD2ZNhDxkpZFMg2nqYNHgElRF7"),
    description: "ACS 201 to 211 and INS 201 to 205.",
    order: 1,
    status: "published",
  },
  {
    id: "drive-200-asisa-pq",
    title: "Past questions",
    association: "asisa",
    level: 200,
    url: folder("1rUBJQKgnevOlt1yIkpGx_aolbM-2GY1c"),
    description: "ACS 201 to 213 and INS 201 to 205.",
    order: 2,
    status: "published",
  },
  {
    id: "drive-200-bsa-materials",
    title: "Course materials",
    association: "bsa",
    level: 200,
    url: folder("1asMITEP3BXNQ2zwd5nXCmFHBKqZPKODr"),
    description: "CCMAS materials and the course list for both semesters.",
    order: 1,
    status: "published",
  },
  {
    id: "drive-200-bsa-pq",
    title: "Past questions",
    association: "bsa",
    level: 200,
    url: folder("1DgeYyC2C1Jou5TcEPa_Hi2_hHrKASwTE"),
    description: "Past questions, with BUA 202 exam prep.",
    order: 2,
    status: "published",
  },
  {
    id: "drive-200-erhrmsa-materials",
    title: "Course materials",
    association: "erhrmsa",
    level: 200,
    url: folder("1RumhlSFzm__rNKou1n_J6YosauyMWuKJ"),
    description: "EHR 201 to 224.",
    order: 1,
    status: "published",
  },
  {
    id: "drive-200-erhrmsa-pq",
    title: "Past questions",
    association: "erhrmsa",
    level: 200,
    url: folder("1W30Hx6Lor6YIdHB2ljSxBXLyV2NU1d0z"),
    order: 2,
    status: "published",
  },
  {
    id: "drive-200-nuasa-materials",
    title: "Course materials",
    association: "nuasa",
    level: 200,
    url: folder("1UGyYxWkstqHGp7cZ0v-cdWcm7F2dUVeR"),
    description: "First and second semester.",
    order: 1,
    status: "published",
  },
  {
    id: "drive-200-nuasa-pq",
    title: "Past questions",
    association: "nuasa",
    level: 200,
    url: folder("1M4K4Fdl8ONFwIr1Hjq5vl4y7dmimO1e_"),
    description: "Past questions and recall sheets.",
    order: 2,
    status: "published",
  },
  {
    id: "drive-300-asisa-materials",
    title: "Course materials",
    association: "asisa",
    level: 300,
    url: folder("174ynpw2SDX_R4hCP1cMax4OeKVu-PZ0f"),
    description: "ACS, FIN and INS 300-level courses.",
    order: 1,
    status: "published",
  },
  {
    id: "drive-100-finsa-materials",
    title: "Course materials",
    association: "finsa",
    level: 100,
    url: folder("1mgmEqrWpPEQMi3JTVejQ13uof0gyQV44"),
    description: "First and second semester.",
    order: 1,
    status: "published",
  },
  {
    id: "drive-100-finsa-pq",
    title: "Past questions",
    association: "finsa",
    level: 100,
    url: folder("1Fz27CoSbwlwgoUQtmxBBiYsd7GKa80Gt"),
    description: "Exam and test papers, including ACC 102, AMS 101 and AMS 102.",
    order: 2,
    status: "published",
  },
  {
    id: "drive-200-finsa-materials",
    title: "Course materials",
    association: "finsa",
    level: 200,
    url: folder("12yke7AhkKehQirKeBa-TYZiN58ih9vr9"),
    description: "First and second semester.",
    order: 1,
    status: "published",
  },
  {
    id: "drive-200-finsa-pq",
    title: "Past questions",
    association: "finsa",
    level: 200,
    url: folder("1uBuC31-jUhO69rtpG-qL2ZU8BTeZ2UDd"),
    description: "Exam papers, including ACC 204, ECO 201, ENT 211, FBA 210 and FIN 202.",
    order: 2,
    status: "published",
  },
  {
    id: "drive-300-finsa-materials",
    title: "Course materials",
    association: "finsa",
    level: 300,
    url: folder("1TJLtSPr8z_oqTuUAnBXesn7mF_J6ME42"),
    description: "First and second semester.",
    order: 1,
    status: "published",
  },
  {
    id: "resources-300-note",
    title: "Coming with the new curriculum",
    association: "erhrmsa",
    level: 300,
    description:
      "Year 3 is on a new curriculum, so there are no resources for this level yet. They will be added as the semester begins and the new curriculum takes effect.",
    order: 1,
    status: "published",
  },
  {
    id: "drive-300-nuasa-materials",
    title: "Course materials",
    association: "nuasa",
    level: 300,
    url: folder("1MW4KmDQiq2_Fu2ABh1wesUMqYiXLW8Um"),
    description: "First and second semester.",
    order: 1,
    status: "published",
  },
  {
    id: "drive-300-nuasa-pq",
    title: "Past questions",
    association: "nuasa",
    level: 300,
    url: folder("1zY_SN4AlVnL6acbSLVroCQzitPT7y0gU"),
    description: "Past questions and recall sheets, with ACC 314 and FBA 310.",
    order: 2,
    status: "published",
  },
  {
    id: "drive-400-asisa-materials",
    title: "Course materials",
    association: "asisa",
    level: 400,
    url: folder("1kc_6nJ-5KFJvq9CxX5eNlJfbUKyxlYrC"),
    description: "ACS 417, 418 and 431, FBA 411 and 414, and INS 412 to 419.",
    order: 1,
    status: "published",
  },
  {
    id: "drive-400-asisa-pq",
    title: "Past questions",
    association: "asisa",
    level: 400,
    url: folder("1tfiMtl5Y4_JLAdVnYluS6dQSSN76ePUv"),
    description: "Papers for each final-year course.",
    order: 2,
    status: "published",
  },
  {
    id: "drive-400-bsa-materials",
    title: "Course materials",
    association: "bsa",
    level: 400,
    url: folder("1RwAGUNl0Ll24VCvFU3d-8_RqOE3Ik7m4"),
    description: "First and second semester.",
    order: 1,
    status: "published",
  },
  {
    id: "drive-400-bsa-pq",
    title: "Past questions",
    association: "bsa",
    level: 400,
    url: folder("1j3OzjS-tD78OXezFXa3c4_yjxSzGDirx"),
    order: 2,
    status: "published",
  },
  {
    id: "drive-400-erhrmsa-materials",
    title: "Course materials",
    association: "erhrmsa",
    level: 400,
    url: folder("1uSn5yNaA5dxzg20IZ-oFYbc7Datrc5TU"),
    description: "CIL 308, FBA 411 and 414, IRP courses, and the reading timetable.",
    order: 1,
    status: "published",
  },
  {
    id: "drive-400-erhrmsa-pq",
    title: "Past questions",
    association: "erhrmsa",
    level: 400,
    url: folder("1FEOPY5GH4tWx7ocdGtPReWzfKnjcU2-Z"),
    description: "FBA 410 practice questions and the exam timetable.",
    order: 2,
    status: "published",
  },
  {
    id: "drive-400-antas-materials",
    title: "Course materials",
    association: "antas",
    level: 400,
    url: folder("1s5PUNFN5FOplDxMjET_A6NpxkCPgu01D"),
    description: "First and second semester.",
    order: 1,
    status: "published",
  },
  {
    id: "resources-asisa",
    title: "ASISA resource folder",
    association: "asisa",
    level: 0,
    url: "https://drive.google.com/drive/folders/1yl2SBsBxoAx2CrQI15SmDJhGO5Ls0Psr",
    order: 0,
    status: "published",
  },
  {
    id: "resources-bsa",
    title: "BSA resource folder",
    association: "bsa",
    level: 0,
    url: "https://drive.google.com/drive/folders/1i1HrhOcMpivQyT4rSLlwyKGkll4NGE7r",
    description: "CCMAS and ARB materials for every year.",
    order: 0,
    status: "published",
  },
  {
    id: "resources-taxation-ccmas",
    title: "CCMAS Taxation",
    association: "antas",
    level: 0,
    url: "https://drive.google.com/drive/folders/1wV_JNM_oLdczCfB1IT8f_X3S8SkYB2v_",
    description: "Taxation materials for the new CCMAS curriculum.",
    order: 0,
    status: "published",
  },
  {
    id: "resources-nuasa",
    title: "NUASA Academic Resource Bank",
    association: "nuasa",
    level: 0,
    url: "https://drive.google.com/drive/folders/1qcIzt8h8BGlnK_sIO0s0rRpHndR9lomg",
    description: "ICAN past questions, recall sheets and video resources, all in one place.",
    order: 0,
    status: "published",
  },
  {
    id: "resources-finsa",
    title: "FINSA resource folder",
    association: "finsa",
    level: 0,
    url: "https://drive.google.com/drive/folders/1cJVo261ubL60TC6tz2exVlPFGAjZ__yu",
    order: 0,
    status: "published",
  },
];

export const infoPages: InfoPage[] = [
  {
    slug: "about",
    title: "About MSA",
    updatedAt: stamp.updatedAt,
    body: `The Management Students’ Association (MSA), University of Lagos, is the student body of the Faculty of Management Sciences for the 2026/2027 session. It sits with the departmental associations: NUASA for Accounting, ASISA for Actuarial Science and Insurance, BSA for Business Administration, FINSA for Finance, ERHRMSA for Employment Relations and Human Resource Management, and ANTAS for Taxation.

MSA publishes the notices, the shared calendar, and the academic tools every department can use. A departmental association keeps its own programmes. BSA and FINSA also publish those on their own sites.

The executive office handles enquiries on weekdays from 10:00 AM to 5:00 PM, as set out in the president’s welcome memo.`,
  },
  {
    slug: "constitution",
    title: "Constitution",
    updatedAt: stamp.updatedAt,
    documentUrl: "/constitution.pdf",
    body: `The constitution of the Management Students’ Association, Faculty of Management Sciences, University of Lagos, is the governing document of the association.

The copy on this page is the 2016 constitution. Download it, or read it below.`,
  },
];
