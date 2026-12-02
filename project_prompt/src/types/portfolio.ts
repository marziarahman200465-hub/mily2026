export type Language = 'en' | 'bn';

export type ProjectCategory = 'Full-Stack' | 'Frontend' | 'PHP & MySQL';

export interface ProjectItem {
  id: string;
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
  featured: boolean;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface SiteProfile {
  nameEn: string;
  nameBn: string;
  roleKickerEn: string;
  roleKickerBn: string;
  heroHeadlineEn: string;
  heroHeadlineBn: string;
  heroLeadEn: string;
  heroLeadBn: string;
  aboutTitleEn: string;
  aboutTitleBn: string;
  bioEn: string[];
  bioBn: string[];
}

export interface SiteContactInfo {
  email: string;
  locationEn: string;
  locationBn: string;
  availabilityEn: string;
  availabilityBn: string;
  githubUrl: string;
  linkedinUrl: string;
  facebookUrl: string;
  whatsappUrl: string;
}

export interface AdminStatus {
  needsSetup: boolean;
  envConfigured: boolean;
}

export interface XamppFileEntry {
  path: string;
  title: string;
  language: 'sql' | 'php' | 'css' | 'js' | 'html' | 'md';
  content: string;
}
