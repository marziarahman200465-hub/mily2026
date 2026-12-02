import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import type {
  ContactMessage,
  ProjectCategory,
  ProjectItem,
  SiteContactInfo,
  SiteProfile,
} from '../src/types/portfolio.ts';

export interface AdminRecord {
  username: string;
  passwordHash: string;
  createdAt: string;
}

interface DatabaseSchema {
  projects: ProjectItem[];
  messages: ContactMessage[];
  admin: AdminRecord | null;
  profile: SiteProfile;
  contactInfo: SiteContactInfo;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'portfolio.json');

const DEFAULT_PROFILE: SiteProfile = {
  nameEn: 'Marzia Rahman',
  nameBn: 'মারজিয়া রহমান',
  roleKickerEn: 'Madaripur, Bangladesh · Full-Stack Web Developer',
  roleKickerBn: 'মাদারীপুর, বাংলাদেশ · ফুল-স্ট্যাক ওয়েব ডেভেলপার',
  heroHeadlineEn: 'Crafting warm, dependable web applications with clean code.',
  heroHeadlineBn: 'পরিচ্ছন্ন কোড ও নান্দনিক ডিজাইনে আধুনিক ওয়েবসাইট নির্মাণ।',
  heroLeadEn:
    'Building responsive user interfaces and reliable MySQL-backed PHP applications for businesses and freelancers across Bangladesh and beyond.',
  heroLeadBn:
    'HTML, CSS, Bootstrap, JavaScript, PHP এবং MySQL ব্যবহার করে রেসপন্সিভ ফ্রন্টএন্ড এবং নির্ভরযোগ্য ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন তৈরি করি।',
  aboutTitleEn: 'Driven by craft, structured code, and continuous learning.',
  aboutTitleBn: 'নিখুঁত ডিজাইন, পরিচ্ছন্ন কোড এবং অবিরাম শেখার আগ্রহ।',
  bioEn: [
    'Hello! I am Marzia Rahman from Madaripur, Bangladesh. My journey into web development began with a curiosity about how thoughtfully designed websites work behind the scenes—and grew into a dedicated commitment to building complete, user-friendly web applications.',
    'I focus on full-stack web development using HTML, CSS, Bootstrap, JavaScript, PHP, and MySQL. From clean, mobile-first layouts to structured relational databases and secure server-side logic, I enjoy bringing clarity and dependability to every layer of a website.',
    'Every project is an opportunity to sharpen my problem-solving skills, write cleaner code, and learn modern best practices. My goal is to grow as a full-stack web developer and trusted freelancer in Bangladesh, helping local businesses and international clients turn their ideas into fast, welcoming websites.',
  ],
  bioBn: [
    'আসসালামু আলাইকুম! আমি মারজিয়া রহমান, বাংলাদেশের মাদারীপুর জেলা থেকে একজন ওয়েব ডেভেলপার। একটি সুন্দর ওয়েবসাইট কীভাবে ব্যবহারকারীর জন্য সহজ ও কার্যকর হয় এবং ব্যাকএন্ডে কীভাবে ডাটাবেজ কাজ করে—এই কৌতূহল থেকেই আমার ওয়েব ডেভেলপমেন্ট যাত্রার শুরু।',
    'আমি বর্তমানে HTML, CSS, Bootstrap, JavaScript, PHP এবং MySQL-এর মাধ্যমে ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট নিয়ে কাজ ও অনুশীলন করছি। মোবাইল-ফার্স্ট রেসপন্সিভ লেআউট থেকে শুরু করে নিরাপদ সার্ভার লজিক ও ডাটাবেজ ডিজাইন—প্রতিটি ধাপে মান বজায় রাখতে আমি ভালোবাসি।',
    'প্রতিটি প্রজেক্ট আমাকে নতুন সমস্যা সমাধান করতে এবং দক্ষতা আরও শাণিত করতে সাহায্য করে। আমার লক্ষ্য হলো বাংলাদেশে একজন দক্ষ ওয়েব ডেভেলপার ও বিশ্বস্ত ফ্রিল্যান্সার হিসেবে নিজেকে গড়ে তোলা এবং দেশ-বিদেশের ক্লায়েন্টদের জন্য আধুনিক, দ্রুতগতির ও নির্ভরযোগ্য ওয়েব সমাধান তৈরি করা।',
  ],
};

const DEFAULT_CONTACT_INFO: SiteContactInfo = {
  email: 'marziarahman200465@gmail.com',
  locationEn: 'Madaripur, Dhaka Division, Bangladesh',
  locationBn: 'মাদারীপুর, ঢাকা বিভাগ, বাংলাদেশ',
  availabilityEn: 'Available for freelance projects & collaborations',
  availabilityBn: 'ফ্রিল্যান্স প্রজেক্ট ও কাজের জন্য প্রস্তুত',
  githubUrl: 'https://github.com/marziarahman',
  linkedinUrl: 'https://linkedin.com/in/marziarahman',
  facebookUrl: 'https://facebook.com',
  whatsappUrl: '#contact-form',
};

const SEED_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-moderne-boutique',
    titleEn: 'Moderne Boutique E-Commerce Store',
    titleBn: 'মডার্ন বুটিক ই-কমার্স স্টোর',
    summaryEn:
      'Responsive boutique fashion storefront featuring category filtering, cart drawer, and PHP/MySQL order tracking.',
    summaryBn:
      'ক্যাটাগরি ফিল্টারিং, শপিং কার্ট এবং PHP ও MySQL-ভিত্তিক অর্ডার ট্র্যাকিংসহ রেসপন্সিভ বুটিক ই-কমার্স ওয়েবসাইট।',
    detailsEn:
      'Built with a mobile-first Bootstrap 5 grid and clean custom CSS variables. Product catalog items and order submissions are stored in normalized MySQL tables (`products`, `orders`, `order_items`) via PHP PDO prepared statements with server-side stock validation.',
    detailsBn:
      'মোবাইল-ফার্স্ট Bootstrap 5 গ্রিড ও কাস্টম CSS দিয়ে নির্মিত। প্রোডাক্ট ক্যাটালগ এবং অর্ডার তথ্য MySQL টেবিলে PHP PDO প্রিপেয়ার্ড স্টেটমেন্টের মাধ্যমে নিরাপদভাবে সংরক্ষিত হয়।',
    category: 'Full-Stack',
    techStack: 'HTML5, CSS3, Bootstrap 5, JavaScript, PHP, MySQL',
    year: '2026',
    imageUrl: '/src/assets/images/project_ecommerce_boutique_1795779740356.jpg',
    liveUrl: '#projects',
    githubUrl: 'https://github.com/marziarahman',
    featured: true,
    createdAt: '2026-09-15T10:00:00.000Z',
  },
  {
    id: 'proj-zenith-clinic',
    titleEn: 'Zenith Clinic Appointment System',
    titleBn: 'জেনিথ ক্লিনিক অ্যাপয়েন্টমেন্ট সিস্টেম',
    summaryEn:
      'Patient appointment booking portal with live doctor schedule checks, slot conflict prevention, and admin queue.',
    summaryBn:
      'ডাক্তারের সময়সূচি যাচাই, স্লট কনফ্লিক্ট প্রতিরোধ এবং অ্যাডমিন রোগী কিউসহ অনলাইন অ্যাপয়েন্টমেন্ট পোর্টাল।',
    detailsEn:
      'Designed to simplify clinic bookings in local healthcare centers. Patients select a department, doctor, and available time slot validated dynamically via Fetch API against PHP & MySQL before confirmation.',
    detailsBn:
      'স্থানীয় ক্লিনিকগুলোর রোগী বুকিং সহজ করার জন্য তৈরি। রোগীরা বিভাগ ও ডাক্তার নির্বাচন করলে Fetch API-এর মাধ্যমে PHP ও MySQL ডাটাবেজে খালি সময় যাচাই হয়।',
    category: 'PHP & MySQL',
    techStack: 'Bootstrap 5, JavaScript, PHP 8 PDO, MySQL',
    year: '2025',
    imageUrl: '/src/assets/images/project_clinic_booking_1795779742204.jpg',
    liveUrl: '#projects',
    githubUrl: 'https://github.com/marziarahman',
    featured: true,
    createdAt: '2025-11-20T10:00:00.000Z',
  },
  {
    id: 'proj-student-portal',
    titleEn: 'University Student Management Portal',
    titleBn: 'শিক্ষার্থী তথ্য ব্যবস্থাপনা পোর্টাল',
    summaryEn:
      'Relational student roster, course enrollment dashboard, and GPA ledger powered by secure PHP session auth.',
    summaryBn:
      'নিরাপদ PHP সেশন অথেনটিকেশনসহ শিক্ষার্থী তালিকা, কোর্স এনরোলমেন্ট এবং ফলাফল ব্যবস্থাপনা ড্যাশবোর্ড।',
    detailsEn:
      'Implements role-protected administrative CRUD operations for student records, semester registrations, and printable transcript summaries using relational foreign keys in MySQL.',
    detailsBn:
      'MySQL রিলেশনাল ফরেন কী ব্যবহার করে শিক্ষার্থীদের তথ্য, সেমিস্টার রেজিস্ট্রেশন এবং ফলাফল সারসংক্ষেপ পরিচালনার জন্য নিরাপদ অ্যাডমিন CRUD সিস্টেম।',
    category: 'PHP & MySQL',
    techStack: 'HTML5, CSS3, Bootstrap 5, PHP 8, MySQL',
    year: '2025',
    imageUrl: '/src/assets/images/project_student_portal_1795779743005.jpg',
    liveUrl: '#projects',
    githubUrl: 'https://github.com/marziarahman',
    featured: false,
    createdAt: '2025-08-10T10:00:00.000Z',
  },
  {
    id: 'proj-terra-kitchen',
    titleEn: 'Terra Kitchen Menu & Reservation UI',
    titleBn: 'টেরা কিচেন মেনু ও রিজার্ভেশন',
    summaryEn:
      'Warm editorial restaurant showcase with interactive dietary menu filters and responsive table reservation flow.',
    summaryBn:
      'ইন্টারঅ্যাক্টিভ মেনু ফিল্টারিং এবং টেবিল রিজার্ভেশন ফর্মসহ আধুনিক রেস্টুরেন্ট ওয়েবসাইট।',
    detailsEn:
      'Focused on crisp typographic hierarchy, high-contrast food photography framing, client-side menu category filtering, and accessible form validation.',
    detailsBn:
      'পরিচ্ছন্ন টাইপোগ্রাফি, আকর্ষণীয় ফটোগ্রাফি ফ্রেমিং, ক্লায়েন্ট-সাইড মেনু ফিল্টারিং এবং অ্যাক্সেসিবল ফর্ম ভ্যালিডেশনের ওপর ভিত্তি করে নির্মিত।',
    category: 'Frontend',
    techStack: 'HTML5, CSS3, Bootstrap 5, JavaScript ES6',
    year: '2026',
    imageUrl: '/src/assets/images/project_restaurant_cms_1795779742056.jpg',
    liveUrl: '#projects',
    githubUrl: 'https://github.com/marziarahman',
    featured: false,
    createdAt: '2026-02-05T10:00:00.000Z',
  },
];

function ensureStore(): DatabaseSchema {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    const initial: DatabaseSchema = {
      projects: SEED_PROJECTS,
      messages: [],
      admin: null,
      profile: DEFAULT_PROFILE,
      contactInfo: DEFAULT_CONTACT_INFO,
    };
    writeStore(initial);
    return initial;
  }
  const raw = fs.readFileSync(DB_FILE, 'utf8');
  const parsed = JSON.parse(raw) as Partial<DatabaseSchema>;
  return {
    projects: Array.isArray(parsed.projects) ? parsed.projects : SEED_PROJECTS,
    messages: Array.isArray(parsed.messages) ? parsed.messages : [],
    admin: parsed.admin ?? null,
    profile: parsed.profile ? { ...DEFAULT_PROFILE, ...parsed.profile } : DEFAULT_PROFILE,
    contactInfo: parsed.contactInfo
      ? { ...DEFAULT_CONTACT_INFO, ...parsed.contactInfo }
      : DEFAULT_CONTACT_INFO,
  };
}

function writeStore(data: DatabaseSchema): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${DB_FILE}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpFile, DB_FILE);
}

export function getSiteContent(): {
  projects: ProjectItem[];
  profile: SiteProfile;
  contactInfo: SiteContactInfo;
} {
  const db = ensureStore();
  return {
    projects: [...db.projects].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    profile: db.profile,
    contactInfo: db.contactInfo,
  };
}

export function updateProfile(next: SiteProfile): SiteProfile {
  const db = ensureStore();
  db.profile = next;
  writeStore(db);
  return db.profile;
}

export function updateContactInfo(next: SiteContactInfo): SiteContactInfo {
  const db = ensureStore();
  db.contactInfo = next;
  writeStore(db);
  return db.contactInfo;
}

export function listProjects(): ProjectItem[] {
  const db = ensureStore();
  return [...db.projects].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function createProject(input: {
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  detailsEn: string;
  detailsBn: string;
  category: ProjectCategory;
  techStack: string;
  year: string;
  imageUrl: string;
  liveUrl: string;
  githubUrl: string;
}): ProjectItem {
  const db = ensureStore();
  const project: ProjectItem = {
    id: `proj-${crypto.randomUUID()}`,
    ...input,
    featured: false,
    createdAt: new Date().toISOString(),
  };
  db.projects.unshift(project);
  writeStore(db);
  return project;
}

export function updateProject(
  id: string,
  input: Partial<Omit<ProjectItem, 'id' | 'createdAt'>>
): ProjectItem | null {
  const db = ensureStore();
  const idx = db.projects.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const updated: ProjectItem = {
    ...db.projects[idx],
    ...input,
  };
  db.projects[idx] = updated;
  writeStore(db);
  return updated;
}

export function deleteProject(id: string): boolean {
  const db = ensureStore();
  const next = db.projects.filter((p) => p.id !== id);
  if (next.length === db.projects.length) return false;
  db.projects = next;
  writeStore(db);
  return true;
}

export function listMessages(): ContactMessage[] {
  const db = ensureStore();
  return [...db.messages].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function createMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): ContactMessage {
  const db = ensureStore();
  const item: ContactMessage = {
    id: `msg-${crypto.randomUUID()}`,
    name: input.name,
    email: input.email,
    subject: input.subject,
    message: input.message,
    isRead: false,
    createdAt: new Date().toISOString(),
  };
  db.messages.unshift(item);
  writeStore(db);
  return item;
}

export function toggleMessageRead(id: string): ContactMessage | null {
  const db = ensureStore();
  const idx = db.messages.findIndex((m) => m.id === id);
  if (idx === -1) return null;
  db.messages[idx] = {
    ...db.messages[idx],
    isRead: !db.messages[idx].isRead,
  };
  writeStore(db);
  return db.messages[idx];
}

export function deleteMessage(id: string): boolean {
  const db = ensureStore();
  const next = db.messages.filter((m) => m.id !== id);
  if (next.length === db.messages.length) return false;
  db.messages = next;
  writeStore(db);
  return true;
}

export function getAdminRecord(): AdminRecord | null {
  const db = ensureStore();
  return db.admin;
}

export function claimAdminRecord(username: string, passwordHash: string): AdminRecord | null {
  const db = ensureStore();
  if (db.admin !== null) {
    return null;
  }
  const record: AdminRecord = {
    username,
    passwordHash,
    createdAt: new Date().toISOString(),
  };
  db.admin = record;
  writeStore(db);
  return record;
}
