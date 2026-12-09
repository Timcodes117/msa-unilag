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
    bio: "Komolafe Oluwapelumi Michael, popularly known as Komo, is a young and motion-inclined individual with a strong passion for leadership and effective representation. Committed to leading with purpose, serving with dedication, and creating meaningful opportunities for the student community, he believes in making a positive and lasting impact through purposeful leadership.",
    photo: "/excos/AU2A1324.JPG",
  },
  {
    id: "exec-5",
    name: "Oyetunde Emmanuel",
    position: "Financial Secretary",
    order: 5,
    department: "Business Administration",
    bio: "Oyetunde Emmanuel Obaloluwa is a Business Administration student at the University of Lagos with a strong interest in Business Management. He currently serves as the Financial Secretary of the Management Students’ Association (MSA) for the 2026/2027 session. A passionate student leader, he pioneered the first-ever BSA Marathon as Sports Secretary of the Business Administration Students’ Association. Beyond academics and leadership, he works as an Executive Assistant and is passionate about personal development, organizational excellence, and creating meaningful impact.",
    photo: "/excos/AU2A1151.JPG",
  },
  {
    id: "exec-6",
    name: "Omotayo Michael Oluwafemi",
    position: "Treasurer",
    order: 6,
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

/** The faculty-wide drive, ERHRM's folders by year (from the VP's desk), and each association's own drive. */
export const academicResources: AcademicResource[] = [
  {
    id: "resources-erhrm-all",
    title: "MSA Academic Resources Drive",
    level: 0,
    url: "https://drive.google.com/drive/folders/1i1HrhOcMpivQyT4rSLlwyKGkll4NGE7r",
    description: "Every department and year in one place: course outlines, slides and other materials for both semesters.",
    order: 0,
    status: "published",
  },
  {
    id: "resources-100",
    title: "First & Second Semester",
    association: "erhrmsa",
    level: 100,
    url: "https://drive.google.com/drive/folders/1xEC57kJrA2y-jGAD8YkxgDk3kt0vZa-Y",
    description: "Both semesters, compiled.",
    order: 1,
    status: "published",
  },
  {
    id: "resources-200-first",
    title: "First Semester",
    association: "erhrmsa",
    level: 200,
    semester: "First",
    url: "https://drive.google.com/drive/folders/11bTMElEpV5v5EQFc8p1Es_l2J6pgpUYt",
    order: 1,
    status: "published",
  },
  {
    id: "resources-200-second",
    title: "Second Semester",
    association: "erhrmsa",
    level: 200,
    semester: "Second",
    url: "https://drive.google.com/drive/folders/1gXqNxDPdhxnH-yt0Z5LLINgFugrSoKWP",
    order: 2,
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
    id: "resources-400-first",
    title: "First Semester",
    association: "erhrmsa",
    level: 400,
    semester: "First",
    url: "https://drive.google.com/drive/folders/1X2jRbOntWeUvYk-g900zHVukML2JxKZ4",
    order: 1,
    status: "published",
  },
  {
    id: "resources-400-second",
    title: "Second Semester",
    association: "erhrmsa",
    level: 400,
    semester: "Second",
    url: "https://drive.google.com/drive/folders/1guI6AHobIJkGhQ4sbxCUKNdWg20jY7bo",
    order: 2,
    status: "published",
  },
  {
    id: "resources-400-other",
    title: "Other materials",
    association: "erhrmsa",
    level: 400,
    url: "https://drive.google.com/drive/folders/1W0Pqv_rIbYimQVMchpkBIfuzGILDQH2y",
    order: 3,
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
