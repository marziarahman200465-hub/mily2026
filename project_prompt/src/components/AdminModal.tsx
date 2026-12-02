import { useEffect, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  Code2,
  Copy,
  Edit3,
  FolderKanban,
  Lock,
  LogOut,
  Mail,
  Save,
  Trash2,
  UserRound,
  X,
} from 'lucide-react';
import { MRMonogram } from './MRMonogram';
import type {
  AdminStatus,
  ContactMessage,
  Language,
  ProjectCategory,
  ProjectItem,
  SiteContactInfo,
  SiteProfile,
  XamppFileEntry,
} from '../types/portfolio';
import type { TranslationContent } from '../i18n/translations';

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationContent;
  lang: Language;
  profile: SiteProfile;
  contactInfo: SiteContactInfo;
  projects: ProjectItem[];
  onPortfolioChanged: () => Promise<void>;
}

const PRESET_IMAGES = [
  {
    label: 'Boutique E-Commerce Preview',
    url: '/src/assets/images/project_ecommerce_boutique_1795779740356.jpg',
  },
  {
    label: 'Clinic Booking Portal Preview',
    url: '/src/assets/images/project_clinic_booking_1795779742204.jpg',
  },
  {
    label: 'Student Portal Dashboard Preview',
    url: '/src/assets/images/project_student_portal_1795779743005.jpg',
  },
  {
    label: 'Restaurant Menu & Reservation Preview',
    url: '/src/assets/images/project_restaurant_cms_1795779742056.jpg',
  },
];

export function AdminModal({
  open,
  onClose,
  t,
  lang,
  profile,
  contactInfo,
  projects,
  onPortfolioChanged,
}: AdminModalProps) {
  // Keep admin token strictly in React memory (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [adminStatus, setAdminStatus] = useState<AdminStatus | null>(null);
  const [statusLoading, setStatusLoading] = useState(false);

  // Auth forms
  const [username, setUsername] = useState('marzia');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  // Dedicated Dashboard Sections
  const [activeTab, setActiveTab] = useState<'profile' | 'projects' | 'contact' | 'xampp'>('profile');
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [msgFilter, setMsgFilter] = useState<'all' | 'unread'>('all');
  const [xamppFiles, setXamppFiles] = useState<XamppFileEntry[]>([]);
  const [selectedFileIndex, setSelectedFileIndex] = useState(0);
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  // Section 1: Profile / About Editor
  const [nameEn, setNameEn] = useState(profile.nameEn);
  const [nameBn, setNameBn] = useState(profile.nameBn);
  const [roleKickerEn, setRoleKickerEn] = useState(profile.roleKickerEn);
  const [roleKickerBn, setRoleKickerBn] = useState(profile.roleKickerBn);
  const [heroHeadlineEn, setHeroHeadlineEn] = useState(profile.heroHeadlineEn);
  const [heroHeadlineBn, setHeroHeadlineBn] = useState(profile.heroHeadlineBn);
  const [heroLeadEn, setHeroLeadEn] = useState(profile.heroLeadEn);
  const [heroLeadBn, setHeroLeadBn] = useState(profile.heroLeadBn);
  const [aboutTitleEn, setAboutTitleEn] = useState(profile.aboutTitleEn);
  const [aboutTitleBn, setAboutTitleBn] = useState(profile.aboutTitleBn);
  const [bioEnText, setBioEnText] = useState(profile.bioEn.join('\n\n'));
  const [bioBnText, setBioBnText] = useState(profile.bioBn.join('\n\n'));
  const [profileFeedback, setProfileFeedback] = useState('');

  // Section 2: Projects Manager
  const [editingId, setEditingId] = useState<string | null>(null);
  const [titleEn, setTitleEn] = useState('');
  const [titleBn, setTitleBn] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('Full-Stack');
  const [year, setYear] = useState('2026');
  const [techStack, setTechStack] = useState('HTML5, CSS3, Bootstrap 5, JavaScript, PHP, MySQL');
  const [summaryEn, setSummaryEn] = useState('');
  const [summaryBn, setSummaryBn] = useState('');
  const [imageUrl, setImageUrl] = useState(PRESET_IMAGES[0].url);
  const [githubUrl, setGithubUrl] = useState('https://github.com/marziarahman');
  const [projectFeedback, setProjectFeedback] = useState('');

  // Section 3: Contact Info Editor
  const [contactEmail, setContactEmail] = useState(contactInfo.email);
  const [locationEn, setLocationEn] = useState(contactInfo.locationEn);
  const [locationBn, setLocationBn] = useState(contactInfo.locationBn);
  const [availabilityEn, setAvailabilityEn] = useState(contactInfo.availabilityEn);
  const [availabilityBn, setAvailabilityBn] = useState(contactInfo.availabilityBn);
  const [contactGithub, setContactGithub] = useState(contactInfo.githubUrl);
  const [contactLinkedin, setContactLinkedin] = useState(contactInfo.linkedinUrl);
  const [contactFacebook, setContactFacebook] = useState(contactInfo.facebookUrl);
  const [contactWhatsapp, setContactWhatsapp] = useState(contactInfo.whatsappUrl);
  const [contactInfoFeedback, setContactInfoFeedback] = useState('');

  useEffect(() => {
    setNameEn(profile.nameEn);
    setNameBn(profile.nameBn);
    setRoleKickerEn(profile.roleKickerEn);
    setRoleKickerBn(profile.roleKickerBn);
    setHeroHeadlineEn(profile.heroHeadlineEn);
    setHeroHeadlineBn(profile.heroHeadlineBn);
    setHeroLeadEn(profile.heroLeadEn);
    setHeroLeadBn(profile.heroLeadBn);
    setAboutTitleEn(profile.aboutTitleEn);
    setAboutTitleBn(profile.aboutTitleBn);
    setBioEnText(profile.bioEn.join('\n\n'));
    setBioBnText(profile.bioBn.join('\n\n'));
  }, [profile]);

  useEffect(() => {
    setContactEmail(contactInfo.email);
    setLocationEn(contactInfo.locationEn);
    setLocationBn(contactInfo.locationBn);
    setAvailabilityEn(contactInfo.availabilityEn);
    setAvailabilityBn(contactInfo.availabilityBn);
    setContactGithub(contactInfo.githubUrl);
    setContactLinkedin(contactInfo.linkedinUrl);
    setContactFacebook(contactInfo.facebookUrl);
    setContactWhatsapp(contactInfo.whatsappUrl);
  }, [contactInfo]);

  useEffect(() => {
    if (!open) return;
    let active = true;
    const loadStatus = async () => {
      setStatusLoading(true);
      try {
        const res = await fetch('/api/admin/status');
        if (!res.ok) return;
        const data = (await res.json()) as AdminStatus;
        if (active) setAdminStatus(data);
      } finally {
        if (active) setStatusLoading(false);
      }
    };
    loadStatus();
    return () => {
      active = false;
    };
  }, [open]);

  const fetchAdminData = async (authToken: string) => {
    const [msgRes, xamppRes] = await Promise.all([
      fetch('/api/admin/messages', {
        headers: { Authorization: `Bearer ${authToken}` },
      }),
      fetch('/api/admin/xampp-bundle', {
        headers: { Authorization: `Bearer ${authToken}` },
      }),
    ]);

    if (msgRes.status === 401 || xamppRes.status === 401) {
      setToken(null);
      return;
    }

    if (msgRes.ok) {
      const msgData = (await msgRes.json()) as { messages: ContactMessage[] };
      setMessages(msgData.messages);
    }
    if (xamppRes.ok) {
      const xamppData = (await xamppRes.json()) as { files: XamppFileEntry[] };
      setXamppFiles(xamppData.files);
    }
  };

  useEffect(() => {
    if (open && token) {
      fetchAdminData(token);
    }
  }, [open, token]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSetup = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (password.length < 8) {
      setAuthError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        throw new Error(data.error || 'Setup failed.');
      }
      setToken(data.token);
      setAdminStatus({ needsSetup: false, envConfigured: false });
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Setup failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        throw new Error(data.error || 'Login failed.');
      }
      setToken(data.token);
      setPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setProfileFeedback('');

    const bioEn = bioEnText
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    const bioBn = bioBnText
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);

    const res = await fetch('/api/admin/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        nameEn,
        nameBn,
        roleKickerEn,
        roleKickerBn,
        heroHeadlineEn,
        heroHeadlineBn,
        heroLeadEn,
        heroLeadBn,
        aboutTitleEn,
        aboutTitleBn,
        bioEn,
        bioBn,
      }),
    });

    if (res.ok) {
      await onPortfolioChanged();
      setProfileFeedback(t.admin.profileAdmin.savedMsg);
    } else {
      const err = (await res.json()) as { error?: string };
      setProfileFeedback(err.error || 'Could not update profile.');
    }
  };

  const handleSaveContactInfo = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setContactInfoFeedback('');

    const res = await fetch('/api/admin/contact-info', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        email: contactEmail,
        locationEn,
        locationBn,
        availabilityEn,
        availabilityBn,
        githubUrl: contactGithub,
        linkedinUrl: contactLinkedin,
        facebookUrl: contactFacebook,
        whatsappUrl: contactWhatsapp,
      }),
    });

    if (res.ok) {
      await onPortfolioChanged();
      setContactInfoFeedback(t.admin.contactAdmin.infoSavedMsg);
    } else {
      const err = (await res.json()) as { error?: string };
      setContactInfoFeedback(err.error || 'Could not update contact info.');
    }
  };

  const handleToggleMessageRead = async (id: string) => {
    if (!token) return;
    const res = await fetch(`/api/admin/messages/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = (await res.json()) as { message: ContactMessage };
      setMessages((prev) => prev.map((m) => (m.id === id ? data.message : m)));
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (!token) return;
    const res = await fetch(`/api/admin/messages/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== id));
    }
  };

  const resetProjectForm = () => {
    setEditingId(null);
    setTitleEn('');
    setTitleBn('');
    setCategory('Full-Stack');
    setYear('2026');
    setTechStack('HTML5, CSS3, Bootstrap 5, JavaScript, PHP, MySQL');
    setSummaryEn('');
    setSummaryBn('');
    setImageUrl(PRESET_IMAGES[0].url);
    setGithubUrl('https://github.com/marziarahman');
  };

  const startEditProject = (proj: ProjectItem) => {
    setEditingId(proj.id);
    setTitleEn(proj.titleEn);
    setTitleBn(proj.titleBn);
    setCategory(proj.category);
    setYear(proj.year);
    setTechStack(proj.techStack);
    setSummaryEn(proj.summaryEn);
    setSummaryBn(proj.summaryBn);
    setImageUrl(proj.imageUrl);
    setGithubUrl(proj.githubUrl);
    setProjectFeedback('');
  };

  const handleSaveProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setProjectFeedback('');

    const payload = {
      titleEn,
      titleBn,
      category,
      year,
      techStack,
      summaryEn,
      summaryBn,
      detailsEn: summaryEn,
      detailsBn: summaryBn,
      imageUrl,
      liveUrl: '#projects',
      githubUrl,
    };

    const url = editingId
      ? `/api/admin/projects/${encodeURIComponent(editingId)}`
      : '/api/admin/projects';
    const method = editingId ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      await onPortfolioChanged();
      resetProjectForm();
      setProjectFeedback(editingId ? 'Project updated.' : 'Project added.');
    } else {
      const errData = (await res.json()) as { error?: string };
      setProjectFeedback(errData.error || 'Could not save project.');
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!token) return;
    const res = await fetch(`/api/admin/projects/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      if (editingId === id) resetProjectForm();
      await onPortfolioChanged();
    }
  };

  const handleCopyFile = async (entry: XamppFileEntry) => {
    try {
      await navigator.clipboard.writeText(entry.content);
      setCopiedPath(entry.path);
      setTimeout(() => setCopiedPath(null), 1800);
    } catch {
      setCopiedPath(null);
    }
  };

  const unreadCount = messages.filter((m) => !m.isRead).length;
  const visibleMessages = msgFilter === 'unread' ? messages.filter((m) => !m.isRead) : messages;
  const currentXamppFile = xamppFiles[selectedFileIndex] || null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#040D1B]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-panel-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 14 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#122541] border border-[#284775] rounded-2xl w-full max-w-6xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl text-[#F8F6F5]"
          >
            {/* Top Modal Bar */}
            <div className="px-6 py-4 bg-[#172F54] border-b border-[#284775] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <MRMonogram variant="badge" size={32} className="shrink-0" />
                <div className="min-w-0">
                  <h2
                    id="admin-panel-title"
                    className="font-display text-xl font-semibold text-[#F8F6F5] truncate"
                  >
                    {t.admin.title}
                  </h2>
                  <p className="text-xs text-[#C8D4E6] mt-0.5 truncate">{t.admin.subtitle}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {token && (
                  <button
                    type="button"
                    onClick={() => setToken(null)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#284775] bg-[#122541] text-xs font-semibold text-[#C8D4E6] hover:text-[#F8F6F5] cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{t.admin.signOut}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.admin.close}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] hover:bg-[#0E274D] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {!token ? (
                <div className="max-w-md mx-auto py-8">
                  <div className="bg-[#172F54] border border-[#284775] rounded-2xl p-6 sm:p-8">
                    <div className="w-10 h-10 rounded-xl bg-[#0E274D] border border-[#2B4E82] flex items-center justify-center text-[#E9BC82] mb-4">
                      <Lock className="w-5 h-5" />
                    </div>

                    {statusLoading ? (
                      <p className="text-sm text-[#C8D4E6]">Checking admin configuration...</p>
                    ) : adminStatus?.needsSetup ? (
                      <form onSubmit={handleSetup} className="space-y-4">
                        <div>
                          <h3 className="font-display text-xl font-medium text-[#F8F6F5]">
                            {t.admin.setupTitle}
                          </h3>
                          <p className="text-xs text-[#C8D4E6] mt-1 leading-relaxed">
                            {t.admin.setupDesc}
                          </p>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.usernameLabel}
                          </label>
                          <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            minLength={3}
                            autoComplete="username"
                            className="w-full px-3 py-2 rounded-xl border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm focus:outline-none focus:border-[#E9BC82]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.passwordLabel}
                          </label>
                          <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={8}
                            autoComplete="new-password"
                            className="w-full px-3 py-2 rounded-xl border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm focus:outline-none focus:border-[#E9BC82]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.confirmPasswordLabel}
                          </label>
                          <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            minLength={8}
                            autoComplete="new-password"
                            className="w-full px-3 py-2 rounded-xl border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm focus:outline-none focus:border-[#E9BC82]"
                          />
                        </div>
                        {authError && (
                          <div className="p-2.5 rounded-lg bg-red-950/60 border border-red-700/60 text-xs text-red-100">
                            {authError}
                          </div>
                        )}
                        <button
                          type="submit"
                          disabled={authBusy}
                          className="w-full py-2.5 rounded-xl bg-[#E9BC82] hover:bg-[#F2D396] text-[#122541] text-sm font-bold transition-colors cursor-pointer"
                        >
                          {t.admin.setupBtn}
                        </button>
                      </form>
                    ) : (
                      <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                          <h3 className="font-display text-xl font-medium text-[#F8F6F5]">
                            {t.admin.loginTitle}
                          </h3>
                          <p className="text-xs text-[#C8D4E6] mt-1 leading-relaxed">
                            {t.admin.loginDesc}
                          </p>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.usernameLabel}
                          </label>
                          <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            autoComplete="username"
                            className="w-full px-3 py-2 rounded-xl border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm focus:outline-none focus:border-[#E9BC82]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.passwordLabel}
                          </label>
                          <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            autoComplete="current-password"
                            className="w-full px-3 py-2 rounded-xl border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm focus:outline-none focus:border-[#E9BC82]"
                          />
                        </div>
                        {authError && (
                          <div className="p-2.5 rounded-lg bg-red-950/60 border border-red-700/60 text-xs text-red-100">
                            {authError}
                          </div>
                        )}
                        <button
                          type="submit"
                          disabled={authBusy}
                          className="w-full py-2.5 rounded-xl bg-[#E9BC82] hover:bg-[#F2D396] text-[#122541] text-sm font-bold transition-colors cursor-pointer"
                        >
                          {t.admin.loginBtn}
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Dedicated Admin Section Tabs */}
                  <div className="flex flex-wrap items-center gap-2 border-b border-[#284775] pb-4">
                    <button
                      type="button"
                      onClick={() => setActiveTab('profile')}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        activeTab === 'profile'
                          ? 'bg-[#E9BC82] text-[#122541]'
                          : 'bg-[#172F54] text-[#C8D4E6] hover:text-[#F8F6F5]'
                      }`}
                    >
                      <UserRound className="w-3.5 h-3.5" />
                      <span>{t.admin.tabs.profile}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('projects')}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        activeTab === 'projects'
                          ? 'bg-[#E9BC82] text-[#122541]'
                          : 'bg-[#172F54] text-[#C8D4E6] hover:text-[#F8F6F5]'
                      }`}
                    >
                      <FolderKanban className="w-3.5 h-3.5" />
                      <span>
                        {t.admin.tabs.projects} ({projects.length})
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('contact')}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        activeTab === 'contact'
                          ? 'bg-[#E9BC82] text-[#122541]'
                          : 'bg-[#172F54] text-[#C8D4E6] hover:text-[#F8F6F5]'
                      }`}
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>
                        {t.admin.tabs.contact} ({unreadCount})
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('xampp')}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        activeTab === 'xampp'
                          ? 'bg-[#E9BC82] text-[#122541]'
                          : 'bg-[#172F54] text-[#C8D4E6] hover:text-[#F8F6F5]'
                      }`}
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>{t.admin.tabs.xampp}</span>
                    </button>
                  </div>

                  {/* Section 1: Profile / About Info */}
                  {activeTab === 'profile' && (
                    <form
                      onSubmit={handleSaveProfile}
                      className="bg-[#172F54] border border-[#284775] rounded-2xl p-6 space-y-5"
                    >
                      <div>
                        <h3 className="font-display text-lg font-medium text-[#F8F6F5]">
                          {t.admin.profileAdmin.heading}
                        </h3>
                        <p className="text-xs text-[#C8D4E6] mt-1">
                          {t.admin.profileAdmin.description}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.profileAdmin.nameEnLabel}
                          </label>
                          <input
                            type="text"
                            value={nameEn}
                            onChange={(e) => setNameEn(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.profileAdmin.nameBnLabel}
                          </label>
                          <input
                            type="text"
                            value={nameBn}
                            onChange={(e) => setNameBn(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.profileAdmin.roleEnLabel}
                          </label>
                          <input
                            type="text"
                            value={roleKickerEn}
                            onChange={(e) => setRoleKickerEn(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.profileAdmin.roleBnLabel}
                          </label>
                          <input
                            type="text"
                            value={roleKickerBn}
                            onChange={(e) => setRoleKickerBn(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.profileAdmin.headlineEnLabel}
                          </label>
                          <input
                            type="text"
                            value={heroHeadlineEn}
                            onChange={(e) => setHeroHeadlineEn(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.profileAdmin.headlineBnLabel}
                          </label>
                          <input
                            type="text"
                            value={heroHeadlineBn}
                            onChange={(e) => setHeroHeadlineBn(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.profileAdmin.leadEnLabel}
                          </label>
                          <textarea
                            rows={2}
                            value={heroLeadEn}
                            onChange={(e) => setHeroLeadEn(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.profileAdmin.leadBnLabel}
                          </label>
                          <textarea
                            rows={2}
                            value={heroLeadBn}
                            onChange={(e) => setHeroLeadBn(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.profileAdmin.aboutTitleEnLabel}
                          </label>
                          <input
                            type="text"
                            value={aboutTitleEn}
                            onChange={(e) => setAboutTitleEn(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.profileAdmin.aboutTitleBnLabel}
                          </label>
                          <input
                            type="text"
                            value={aboutTitleBn}
                            onChange={(e) => setAboutTitleBn(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.profileAdmin.bioEnLabel}
                          </label>
                          <textarea
                            rows={6}
                            value={bioEnText}
                            onChange={(e) => setBioEnText(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm leading-relaxed"
                          />
                          <p className="text-[11px] text-[#C8D4E6] mt-1">
                            {t.admin.profileAdmin.bioHint}
                          </p>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.profileAdmin.bioBnLabel}
                          </label>
                          <textarea
                            rows={6}
                            value={bioBnText}
                            onChange={(e) => setBioBnText(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm leading-relaxed"
                          />
                          <p className="text-[11px] text-[#C8D4E6] mt-1">
                            {t.admin.profileAdmin.bioHint}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#284775]">
                        {profileFeedback ? (
                          <span className="text-xs font-semibold text-[#F2D396]">
                            {profileFeedback}
                          </span>
                        ) : (
                          <span />
                        )}
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E9BC82] hover:bg-[#F2D396] text-[#122541] text-xs font-bold cursor-pointer"
                        >
                          <Save className="w-3.5 h-3.5" />
                          <span>{t.admin.profileAdmin.saveBtn}</span>
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Section 2: Projects Manager */}
                  {activeTab === 'projects' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      <form
                        onSubmit={handleSaveProject}
                        className="lg:col-span-5 bg-[#172F54] border border-[#284775] rounded-2xl p-5 space-y-3"
                      >
                        <h3 className="font-display text-lg font-medium text-[#F8F6F5]">
                          {editingId
                            ? t.admin.projectsAdmin.editTitle
                            : t.admin.projectsAdmin.addTitle}
                        </h3>

                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.projectsAdmin.titleEnLabel}
                          </label>
                          <input
                            type="text"
                            value={titleEn}
                            onChange={(e) => setTitleEn(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.projectsAdmin.titleBnLabel}
                          </label>
                          <input
                            type="text"
                            value={titleBn}
                            onChange={(e) => setTitleBn(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                              {t.admin.projectsAdmin.categoryLabel}
                            </label>
                            <select
                              value={category}
                              onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                              className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                            >
                              <option value="Full-Stack">Full-Stack</option>
                              <option value="Frontend">Frontend</option>
                              <option value="PHP & MySQL">PHP &amp; MySQL</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                              {t.admin.projectsAdmin.yearLabel}
                            </label>
                            <input
                              type="text"
                              value={year}
                              onChange={(e) => setYear(e.target.value)}
                              required
                              className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.projectsAdmin.techLabel}
                          </label>
                          <input
                            type="text"
                            value={techStack}
                            onChange={(e) => setTechStack(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.projectsAdmin.summaryEnLabel}
                          </label>
                          <textarea
                            rows={2}
                            value={summaryEn}
                            onChange={(e) => setSummaryEn(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.projectsAdmin.summaryBnLabel}
                          </label>
                          <textarea
                            rows={2}
                            value={summaryBn}
                            onChange={(e) => setSummaryBn(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.projectsAdmin.imageLabel}
                          </label>
                          <select
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          >
                            {PRESET_IMAGES.map((img) => (
                              <option key={img.url} value={img.url}>
                                {img.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.projectsAdmin.githubUrlLabel}
                          </label>
                          <input
                            type="url"
                            value={githubUrl}
                            onChange={(e) => setGithubUrl(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>

                        {projectFeedback && (
                          <div className="text-xs font-semibold text-[#F2D396]">
                            {projectFeedback}
                          </div>
                        )}

                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="submit"
                            className="flex-1 py-2.5 px-4 rounded-xl bg-[#E9BC82] hover:bg-[#F2D396] text-[#122541] text-xs font-bold cursor-pointer"
                          >
                            {editingId
                              ? t.admin.projectsAdmin.updateBtn
                              : t.admin.projectsAdmin.saveBtn}
                          </button>
                          {editingId && (
                            <button
                              type="button"
                              onClick={resetProjectForm}
                              className="py-2.5 px-3 rounded-xl border border-[#284775] bg-[#122541] text-xs font-semibold text-[#F8F6F5] cursor-pointer"
                            >
                              {t.admin.projectsAdmin.cancelEdit}
                            </button>
                          )}
                        </div>
                      </form>

                      <div className="lg:col-span-7 space-y-3">
                        {projects.map((proj) => (
                          <div
                            key={proj.id}
                            className="p-4 rounded-2xl border border-[#284775] bg-[#172F54] flex items-start justify-between gap-4"
                          >
                            <div className="min-w-0">
                              <div className="text-xs text-[#F2D396] tabular-nums">
                                {proj.category} · {proj.year}
                              </div>
                              <div className="font-display text-base font-medium text-[#F8F6F5] mt-0.5">
                                {lang === 'bn' ? proj.titleBn : proj.titleEn}
                              </div>
                              <div className="text-xs text-[#C8D4E6] mt-1 truncate">
                                {proj.techStack}
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => startEditProject(proj)}
                                aria-label={t.admin.projectsAdmin.editBtn}
                                className="p-2 rounded-lg border border-[#284775] text-[#F8F6F5] hover:bg-[#0E274D] cursor-pointer"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteProject(proj.id)}
                                aria-label={t.admin.projectsAdmin.deleteBtn}
                                className="p-2 rounded-lg border border-[#284775] text-red-400 hover:bg-red-950/60 cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Section 3: Contact Info & Messages */}
                  {activeTab === 'contact' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      {/* Left: Editable Contact Info */}
                      <form
                        onSubmit={handleSaveContactInfo}
                        className="lg:col-span-5 bg-[#172F54] border border-[#284775] rounded-2xl p-5 space-y-3"
                      >
                        <div>
                          <h3 className="font-display text-lg font-medium text-[#F8F6F5]">
                            {t.admin.contactAdmin.infoHeading}
                          </h3>
                          <p className="text-xs text-[#C8D4E6] mt-0.5">
                            {t.admin.contactAdmin.infoDesc}
                          </p>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.contactAdmin.emailLabel}
                          </label>
                          <input
                            type="email"
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                              {t.admin.contactAdmin.locationEnLabel}
                            </label>
                            <input
                              type="text"
                              value={locationEn}
                              onChange={(e) => setLocationEn(e.target.value)}
                              required
                              className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                              {t.admin.contactAdmin.locationBnLabel}
                            </label>
                            <input
                              type="text"
                              value={locationBn}
                              onChange={(e) => setLocationBn(e.target.value)}
                              required
                              className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                              {t.admin.contactAdmin.availabilityEnLabel}
                            </label>
                            <input
                              type="text"
                              value={availabilityEn}
                              onChange={(e) => setAvailabilityEn(e.target.value)}
                              required
                              className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                              {t.admin.contactAdmin.availabilityBnLabel}
                            </label>
                            <input
                              type="text"
                              value={availabilityBn}
                              onChange={(e) => setAvailabilityBn(e.target.value)}
                              required
                              className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.contactAdmin.githubLabel}
                          </label>
                          <input
                            type="url"
                            value={contactGithub}
                            onChange={(e) => setContactGithub(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.contactAdmin.linkedinLabel}
                          </label>
                          <input
                            type="url"
                            value={contactLinkedin}
                            onChange={(e) => setContactLinkedin(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.contactAdmin.facebookLabel}
                          </label>
                          <input
                            type="url"
                            value={contactFacebook}
                            onChange={(e) => setContactFacebook(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#F8F6F5] mb-1">
                            {t.admin.contactAdmin.whatsappLabel}
                          </label>
                          <input
                            type="text"
                            value={contactWhatsapp}
                            onChange={(e) => setContactWhatsapp(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-[#284775] bg-[#122541] text-[#F8F6F5] text-sm"
                          />
                        </div>

                        {contactInfoFeedback && (
                          <div className="text-xs font-semibold text-[#F2D396]">
                            {contactInfoFeedback}
                          </div>
                        )}

                        <button
                          type="submit"
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#E9BC82] hover:bg-[#F2D396] text-[#122541] text-xs font-bold cursor-pointer"
                        >
                          <Save className="w-3.5 h-3.5" />
                          <span>{t.admin.contactAdmin.saveInfoBtn}</span>
                        </button>
                      </form>

                      {/* Right: Incoming Contact Messages */}
                      <div className="lg:col-span-7 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div>
                            <h3 className="font-display text-lg font-medium text-[#F8F6F5]">
                              {t.admin.contactAdmin.messagesHeading}
                            </h3>
                            <div className="flex items-center gap-3 text-xs text-[#C8D4E6] tabular-nums mt-0.5">
                              <span>
                                {t.admin.messages.totalLabel}:{' '}
                                <strong className="text-[#F8F6F5]">{messages.length}</strong>
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>
                                {t.admin.messages.unreadLabel}:{' '}
                                <strong className="text-[#F2D396]">{unreadCount}</strong>
                              </span>
                            </div>
                          </div>

                          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#172F54] border border-[#284775]">
                            <button
                              type="button"
                              onClick={() => setMsgFilter('all')}
                              className={`px-3 py-1 rounded-md text-xs font-bold cursor-pointer ${
                                msgFilter === 'all'
                                  ? 'bg-[#E9BC82] text-[#122541] shadow-xs'
                                  : 'text-[#C8D4E6]'
                              }`}
                            >
                              {t.admin.messages.filterAll}
                            </button>
                            <button
                              type="button"
                              onClick={() => setMsgFilter('unread')}
                              className={`px-3 py-1 rounded-md text-xs font-bold cursor-pointer ${
                                msgFilter === 'unread'
                                  ? 'bg-[#E9BC82] text-[#122541] shadow-xs'
                                  : 'text-[#C8D4E6]'
                              }`}
                            >
                              {t.admin.messages.filterUnread}
                            </button>
                          </div>
                        </div>

                        {visibleMessages.length === 0 ? (
                          <div className="p-10 rounded-2xl border border-[#284775] bg-[#172F54] text-center text-sm text-[#C8D4E6]">
                            {t.admin.messages.empty}
                          </div>
                        ) : (
                          <div className="divide-y divide-[#284775] border border-[#284775] rounded-2xl bg-[#172F54] overflow-hidden">
                            {visibleMessages.map((msg) => (
                              <div
                                key={msg.id}
                                className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                              >
                                <div className="space-y-1.5 min-w-0">
                                  <div className="flex flex-wrap items-center gap-2 text-xs">
                                    <span
                                      className={`font-semibold ${
                                        msg.isRead ? 'text-[#C8D4E6]' : 'text-[#F2D396]'
                                      }`}
                                    >
                                      {msg.isRead
                                        ? t.admin.messages.statusRead
                                        : t.admin.messages.statusUnread}
                                    </span>
                                    <span aria-hidden="true" className="text-[#2B4E82]">
                                      ·
                                    </span>
                                    <span className="font-semibold text-[#F8F6F5]">{msg.name}</span>
                                    <span aria-hidden="true" className="text-[#2B4E82]">
                                      ·
                                    </span>
                                    <a
                                      href={`mailto:${msg.email}`}
                                      className="text-[#F2D396] hover:underline truncate"
                                    >
                                      {msg.email}
                                    </a>
                                    <span aria-hidden="true" className="text-[#2B4E82]">
                                      ·
                                    </span>
                                    <span className="text-[#C8D4E6] tabular-nums">
                                      {new Date(msg.createdAt).toLocaleString()}
                                    </span>
                                  </div>
                                  <div className="text-sm font-semibold text-[#F8F6F5]">
                                    {msg.subject}
                                  </div>
                                  <p className="text-sm text-[#DCE5F2] whitespace-pre-wrap leading-relaxed">
                                    {msg.message}
                                  </p>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => handleToggleMessageRead(msg.id)}
                                    className="px-3 py-1.5 rounded-lg border border-[#284775] text-xs font-semibold text-[#F8F6F5] hover:bg-[#0E274D] cursor-pointer whitespace-nowrap"
                                  >
                                    {msg.isRead
                                      ? t.admin.messages.markUnread
                                      : t.admin.messages.markRead}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteMessage(msg.id)}
                                    aria-label={t.admin.messages.deleteBtn}
                                    className="p-2 rounded-lg border border-[#284775] text-red-400 hover:bg-red-950/60 cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Section 4: XAMPP PHP & MySQL Source Bundle */}
                  {activeTab === 'xampp' && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-display text-lg font-medium text-[#F8F6F5]">
                          {t.admin.xamppGuide.heading}
                        </h3>
                        <p className="text-xs text-[#C8D4E6] mt-1">
                          {t.admin.xamppGuide.description}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                        <div className="lg:col-span-4 border border-[#284775] rounded-xl bg-[#172F54] divide-y divide-[#284775] overflow-hidden">
                          {xamppFiles.map((file, idx) => (
                            <button
                              key={file.path}
                              type="button"
                              onClick={() => setSelectedFileIndex(idx)}
                              className={`w-full text-left px-3.5 py-2.5 text-xs transition-colors cursor-pointer ${
                                selectedFileIndex === idx
                                  ? 'bg-[#0E274D] text-[#F2D396] font-semibold'
                                  : 'text-[#F8F6F5] hover:bg-[#0C2242]'
                              }`}
                            >
                              <div className="truncate">{file.path}</div>
                              <div className="text-[11px] text-[#C8D4E6] font-normal mt-0.5">
                                {file.title}
                              </div>
                            </button>
                          ))}
                        </div>

                        <div className="lg:col-span-8 border border-[#284775] rounded-xl bg-[#040D1B] text-[#F8F6F5] overflow-hidden">
                          {currentXamppFile && (
                            <>
                              <div className="px-4 py-2.5 bg-[#172F54] border-b border-[#284775] flex items-center justify-between gap-3">
                                <span className="text-xs font-mono text-[#F2D396] truncate">
                                  {currentXamppFile.path}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleCopyFile(currentXamppFile)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#E9BC82] hover:bg-[#F2D396] text-[#122541] text-xs font-bold cursor-pointer shrink-0"
                                >
                                  {copiedPath === currentXamppFile.path ? (
                                    <>
                                      <Check className="w-3.5 h-3.5" />
                                      <span>{t.admin.xamppGuide.copiedBtn}</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" />
                                      <span>{t.admin.xamppGuide.copyBtn}</span>
                                    </>
                                  )}
                                </button>
                              </div>
                              <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto max-h-[420px]">
                                <code>{currentXamppFile.content}</code>
                              </pre>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
