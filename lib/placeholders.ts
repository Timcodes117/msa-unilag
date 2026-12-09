import type {
  ActivityEntry,
  AdminAccount,
  Announcement,
  Association,
  BlogPost,
  Executive,
  GalleryItem,
  InfoPage,
  MsaEvent,
  PastQuestion,
  SiteSettings,
  Sponsor,
} from "./types";
import { site } from "./site";

/*
 * Working content for the public site until MSA supplies a final copy deck.
 * Swap this module for a database later; pages already read through lib/data/public.ts.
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
  {
    id: "ann-1",
    slug: "welcome-to-the-new-msa-website",
    status: "published",
    title: "The MSA website is open to everyone",
    summary: "News, events, leadership and academic tools are public. No student login required.",
    body: `The Management Students Association website has been rebuilt so every visitor can find official information without an account. News, events, leadership, the constitution, past questions and the CGPA calculator are all available from the first page.

This is a public-first site. If you are a student in the Faculty of Management Sciences, a parent, a prospective student or a partner, you should be able to read what MSA is doing without being asked to sign in.

If a notice looks out of date, write to the association through the contacts on this site. The secretariat will correct it on the news page.`,
    publishedAt: "2026-10-10T09:00:00.000Z",
    ...stamp,
  },
  {
    id: "ann-2",
    slug: "sample-academic-notice",
    status: "draft",
    title: "Academic calendar reminder for Harmattan semester",
    summary: "Lectures, continuous assessment and faculty activities for the current session.",
    body: `The Harmattan semester is underway. Students should confirm course registrations, attend lectures as scheduled and watch this site for faculty-wide notices from MSA.

Continuous assessment dates are set by departments. If your departmental association publishes a test timetable, treat that as the working list until the faculty office issues a combined calendar.

MSA will post reminders here for association-wide academic briefings, past-question uploads and calculator workshops. Departmental notices still sit with your class representatives.`,
    publishedAt: "2026-10-05T09:00:00.000Z",
    ...stamp,
  },
  {
    id: "ann-4",
    slug: "faculty-week-volunteers",
    status: "draft",
    title: "Call for Faculty Week volunteers",
    summary: "Join the planning teams for programmes, publicity, welfare and protocol.",
    body: `Faculty Week is one of the largest gatherings of management students on campus. MSA is opening volunteer slots for programmes, publicity, welfare, protocol and logistics.

Volunteers should be registered students of the Faculty of Management Sciences and available for planning meetings in the weeks leading up to the event. No prior executive experience is required.

Interest should be sent through your departmental association or the MSA public relations desk. Names of confirmed volunteers will be published with the full Faculty Week programme.`,
    publishedAt: "2026-09-22T09:00:00.000Z",
    ...stamp,
  },
  {
    id: "ann-5",
    slug: "cgpa-calculator-is-live",
    status: "published",
    title: "CGPA calculator is live for every visitor",
    summary: "Work out semester GPA and cumulative CGPA on a 5-point scale, free and without sign-in.",
    body: `The CGPA calculator on this site is free. Enter this semester's units and grades, optionally add your previous CGPA and total units, and you will see both semester GPA and cumulative CGPA.

The scale used here is the five-point scale common across the University of Lagos. It is a working tool for students, not an official transcript. Your departmental result remains the record that counts.

If the scale or rounding rules need to change after MSA confirms faculty policy, the calculator will be updated and a notice will be posted here.`,
    publishedAt: "2026-09-18T09:00:00.000Z",
    ...stamp,
  },
  {
    id: "ann-3",
    slug: "unpublished-draft",
    status: "draft",
    title: "Draft: executive handing-over notes",
    summary: "Internal draft for the admin dashboard only.",
    body: `This draft is not visible to the public. It is here so administrators can see how unpublished announcements are kept off the site until they are ready.`,
    publishedAt: "2026-10-12T09:00:00.000Z",
    ...stamp,
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "post-1",
    slug: "sample-blog-post",
    status: "published",
    title: "How to read your CGPA without panic",
    excerpt: "A calm walkthrough of units, grade points and what the number on this site actually means.",
    body: `A CGPA is a running average, not a verdict on the rest of your degree. It moves when you add a new semester of units. A difficult Harmattan does not lock the number forever.

Start with this semester. List each course, the credit units and the grade. The calculator on this site turns those into a semester GPA. If you also enter the CGPA and units you already have, it will show a new cumulative figure.

Treat the result as a planning number. It helps you see how a set of grades would land. It does not replace your departmental spreadsheet or the official result that comes from the university.

If you are close to a class of degree boundary, talk to a course adviser. Small changes in units and grades matter more than a slogan about working harder.`,
    author: "MSA Academic Desk",
    publishedAt: "2026-10-08T09:00:00.000Z",
    coverImage: "/IridescentCalculator.png",
    ...stamp,
  },
  {
    id: "post-2",
    slug: "another-sample-post",
    status: "published",
    title: "A week in the Faculty of Management Sciences",
    excerpt: "Lectures, association meetings and the quieter corners of Akoka campus.",
    body: `Most weeks in the faculty are a mix of lectures, group work and association meetings. Mornings fill the lecture rooms. Afternoons often belong to departmental associations and MSA desks that sit between classes.

If you are new, the useful habit is simple: know where your next lecture is, know who your class representative is, and know where MSA posts notices. This website is one of those noticeboards. The others are still WhatsApp groups and faculty boards.

Campus is quieter on some afternoons than Instagram suggests. That is a good time for the library, past questions and the calculator. Faculty Week and sports days are the loud exception, not the everyday rhythm.`,
    author: "MSA Editorial Team",
    publishedAt: "2026-09-28T09:00:00.000Z",
    coverImage: "/campus/senate-house.jpg",
    ...stamp,
  },
  {
    id: "post-3",
    slug: "why-the-constitution-matters",
    status: "published",
    title: "Why students should actually read the constitution",
    excerpt: "Elections, dues, impeachment and meetings are written down. The document is public for a reason.",
    body: `Student associations run on memory until they do not. Then people reach for the constitution. It sets who can vote, how executives are chosen, how money is reported and how a meeting is properly called.

You do not need to memorise it. You should know it exists, that it is public, and that arguments about elections or dues have a written reference. MSA is putting that document on this site so nobody has to ask a friend for a PDF.

If a clause is unclear, that is a question for a general meeting, not a rumour. Read the full document on the constitution page.`,
    author: "MSA Secretariat",
    publishedAt: "2026-09-12T09:00:00.000Z",
    coverImage: "/campus/unilag-gate.jpg",
    ...stamp,
  },
];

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
  {
    id: "event-1",
    slug: "sample-upcoming-event",
    status: "draft",
    title: "MSA Town Hall",
    summary: "Open briefing on the session plan, faculty week and student welfare.",
    body: `The town hall is open to every student in the Faculty of Management Sciences. Executives will walk through the session plan, Faculty Week, welfare support and how to reach the association.

Bring questions. This is a meeting, not a rally. Time is set aside for departmental associations to raise issues that affect more than one class.

If you cannot attend, a written summary will be published on the news page afterwards.`,
    startsAt: "2026-11-20T10:00:00.000Z",
    endsAt: "2026-11-20T14:00:00.000Z",
    location: "Faculty of Management Sciences Lecture Theatre, Akoka",
    ...stamp,
  },
  {
    id: "event-3",
    slug: "faculty-week-2026",
    status: "published",
    title: "Faculty Week 2026",
    summary: "A week of academic, social and sporting programmes for management students.",
    body: `Faculty Week brings the departments of the Faculty of Management Sciences together for lectures, competitions, service projects and social programmes.

The detailed timetable will be published as each day is confirmed. Expect an opening lecture, departmental showcases, a career conversation and a closing social.

Volunteers and departmental contingents should watch the news page for call-ups. Visitors from other faculties are welcome to public sessions.`,
    startsAt: "2026-12-01T09:00:00.000Z",
    endsAt: "2026-12-05T18:00:00.000Z",
    location: "Faculty of Management Sciences, University of Lagos",
    ...stamp,
  },
  {
    id: "event-4",
    slug: "career-conversation",
    status: "draft",
    title: "Career conversation: internships and first roles",
    summary: "Practitioners and alumni on internships, NYSC placements and first jobs.",
    body: `This afternoon session is for students who want a practical picture of internships, NYSC placements and first roles in accounting, finance, administration and related fields.

Speakers are invited as guests of MSA. Their views are their own. The aim is a useful conversation, not a sales pitch.

Registration is not required. Arrive early if you want a seat near the front. A short reading list of public career resources will be shared on the blog afterwards.`,
    startsAt: "2026-11-05T13:00:00.000Z",
    endsAt: "2026-11-05T16:00:00.000Z",
    location: "Jelili Adebisi Lecture Theatre",
    ...stamp,
  },
  {
    id: "event-2",
    slug: "sample-past-event",
    status: "draft",
    title: "Freshers' orientation",
    summary: "Welcome for new students of the Faculty of Management Sciences.",
    body: `Orientation introduced new students to the faculty, departmental associations and MSA. Sessions covered how to read a timetable, where to find past questions, and how the association is organised.

If you missed it, the CGPA calculator, past questions and leadership pages on this site cover the same ground in writing. Your class representative remains the first person to ask about departmental groups.`,
    startsAt: "2026-09-15T10:00:00.000Z",
    endsAt: "2026-09-15T14:00:00.000Z",
    location: "Faculty of Management Sciences Lecture Theatre, Akoka",
    ...stamp,
  },
  {
    id: "event-5",
    slug: "inter-departmental-games",
    status: "draft",
    title: "Inter-departmental games",
    summary: "Football, track events and board games across the faculty.",
    body: `The games day brought departments together for football, track events and indoor games. It sat between lectures and Faculty Week as a lighter faculty gathering.

Results and photographs live in the gallery. Next year's edition will be announced with the rest of the social calendar.`,
    startsAt: "2026-08-22T08:00:00.000Z",
    endsAt: "2026-08-22T17:00:00.000Z",
    location: "UNILAG Sports Centre",
    ...stamp,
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

export const galleryItems: GalleryItem[] = [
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
  { id: "photo-1", title: "Orientation morning, lecture theatre", album: "Orientation", source: null, status: "draft" },
  { id: "photo-2", title: "New students at registration", album: "Orientation", source: null, status: "draft" },
  { id: "photo-3", title: "Class representatives briefing", album: "Orientation", source: null, status: "draft" },
  { id: "photo-4", title: "Opening lecture, Faculty Week", album: "Faculty Week", source: null, status: "draft" },
  { id: "photo-5", title: "Departmental showcase", album: "Faculty Week", source: null, status: "draft" },
  { id: "photo-6", title: "Volunteers at the information desk", album: "Faculty Week", source: null, status: "draft" },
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
  { id: "photo-9", title: "Inter-departmental football", album: "Games day", source: null, status: "draft" },
];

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

export const pastQuestions: PastQuestion[] = [
  { id: "pq-1", courseCode: "ACC 101", courseTitle: "Introduction to Financial Accounting", level: 100, session: "2024/2025", semester: "First", access: "public", status: "published" },
  { id: "pq-2", courseCode: "BUS 101", courseTitle: "Introduction to Business", level: 100, session: "2024/2025", semester: "First", access: "public", status: "published" },
  { id: "pq-3", courseCode: "ECO 111", courseTitle: "Principles of Economics I", level: 100, session: "2024/2025", semester: "First", access: "public", status: "published" },
  { id: "pq-4", courseCode: "ACC 201", courseTitle: "Intermediate Financial Accounting", level: 200, session: "2024/2025", semester: "First", access: "public", status: "published" },
  { id: "pq-5", courseCode: "BUS 211", courseTitle: "Principles of Management", level: 200, session: "2024/2025", semester: "Second", access: "public", status: "published" },
  { id: "pq-6", courseCode: "FIN 201", courseTitle: "Principles of Finance", level: 200, session: "2024/2025", semester: "Second", access: "public", status: "published" },
  { id: "pq-7", courseCode: "ACC 301", courseTitle: "Cost Accounting", level: 300, session: "2023/2024", semester: "First", access: "public", status: "published" },
  { id: "pq-8", courseCode: "FIN 301", courseTitle: "Corporate Finance", level: 300, session: "2023/2024", semester: "Second", access: "public", status: "published" },
  { id: "pq-9", courseCode: "BUS 311", courseTitle: "Human Resource Management", level: 300, session: "2023/2024", semester: "First", access: "public", status: "published" },
  { id: "pq-10", courseCode: "ACC 401", courseTitle: "Advanced Financial Accounting", level: 400, session: "2023/2024", semester: "First", access: "public", status: "published" },
  { id: "pq-11", courseCode: "INS 101", courseTitle: "Introduction to Insurance", level: 100, session: "2024/2025", semester: "Second", access: "public", status: "published" },
  { id: "pq-12", courseCode: "ACT 101", courseTitle: "Introduction to Actuarial Science", level: 100, session: "2024/2025", semester: "Second", access: "public", status: "published" },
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
