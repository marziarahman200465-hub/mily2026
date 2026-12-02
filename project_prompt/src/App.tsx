import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { translations } from './i18n/translations';
import type {
  Language,
  ProjectItem,
  SiteContactInfo,
  SiteProfile,
} from './types/portfolio';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AdminModal } from './components/AdminModal';

const FALLBACK_PROFILE: SiteProfile = {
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

const FALLBACK_CONTACT: SiteContactInfo = {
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

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [profile, setProfile] = useState<SiteProfile>(FALLBACK_PROFILE);
  const [contactInfo, setContactInfo] = useState<SiteContactInfo>(FALLBACK_CONTACT);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [adminOpen, setAdminOpen] = useState(false);

  const t = translations[lang];
  const brandName = lang === 'bn' ? profile.nameBn : profile.nameEn;

  const loadPortfolio = useCallback(async () => {
    try {
      const res = await fetch('/api/portfolio');
      if (res.ok) {
        const data = (await res.json()) as {
          projects: ProjectItem[];
          profile: SiteProfile;
          contactInfo: SiteContactInfo;
        };
        setProjects(data.projects);
        setProfile(data.profile);
        setContactInfo(data.contactInfo);
      }
    } finally {
      setProjectsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPortfolio();
  }, [loadPortfolio]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#122541] text-[#F8F6F5]">
        <Preloader brandName={brandName} subtitle={t.preloader.subtitle} />

        <Navbar
          lang={lang}
          onToggleLang={setLang}
          brandName={brandName}
          t={t}
          onOpenAdmin={() => setAdminOpen(true)}
        />

        <main className="flex-1">
          <HeroSection t={t} lang={lang} profile={profile} />
          <MarqueeRibbon text={t.marquee} />
          <AboutSection t={t} lang={lang} profile={profile} />
          <SkillsSection t={t} />
          <ProjectsSection
            t={t}
            lang={lang}
            projects={projects}
            loading={projectsLoading}
          />
          <ContactSection t={t} lang={lang} contactInfo={contactInfo} />
        </main>

        <Footer t={t} brandName={brandName} onOpenAdmin={() => setAdminOpen(true)} />

        <AdminModal
          open={adminOpen}
          onClose={() => setAdminOpen(false)}
          t={t}
          lang={lang}
          profile={profile}
          contactInfo={contactInfo}
          projects={projects}
          onPortfolioChanged={loadPortfolio}
        />
      </div>
    </MotionConfig>
  );
}
