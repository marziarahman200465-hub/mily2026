import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Code2, ExternalLink, Layers, X } from 'lucide-react';
import type { Language, ProjectCategory, ProjectItem } from '../types/portfolio';
import type { TranslationContent } from '../i18n/translations';

interface ProjectsSectionProps {
  t: TranslationContent;
  lang: Language;
  projects: ProjectItem[];
  loading: boolean;
}

type FilterKey = 'all' | ProjectCategory;

export function ProjectsSection({ t, lang, projects, loading }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filtered =
    filter === 'all' ? projects : projects.filter((proj) => proj.category === filter);

  const filterOptions: Array<{ key: FilterKey; label: string }> = [
    { key: 'all', label: t.projects.filters.all },
    { key: 'Full-Stack', label: t.projects.filters.fullStack },
    { key: 'Frontend', label: t.projects.filters.frontend },
    { key: 'PHP & MySQL', label: t.projects.filters.phpMysql },
  ];

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="projects" className="py-20 lg:py-28 bg-[#F8F6F5] text-[#122541]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#926932] mb-2">{t.projects.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#122541] headline-balance">
              {t.projects.title}
            </h2>
            <p className="mt-3 text-base text-[#4B5F7E] leading-relaxed">{t.projects.subtitle}</p>
          </div>

          {/* Interactive Filter Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Project category filter"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white border border-[#E4DDD4] self-start lg:self-auto"
          >
            {filterOptions.map((opt) => (
              <button
                key={opt.key}
                role="tab"
                type="button"
                aria-selected={filter === opt.key}
                onClick={() => setFilter(opt.key)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === opt.key
                    ? 'bg-[#122541] text-[#F2D396] shadow-xs'
                    : 'text-[#4B5F7E] hover:text-[#122541]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((n) => (
              <div
                key={n}
                className="rounded-2xl border border-[#E4DDD4] bg-white h-96 animate-pulse"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-12 p-12 rounded-2xl border border-[#E4DDD4] bg-white text-center text-sm text-[#4B5F7E]">
            {t.projects.emptyState}
          </div>
        ) : (
          <motion.div layout className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, idx) => {
                const title = lang === 'bn' ? project.titleBn : project.titleEn;
                const summary = lang === 'bn' ? project.summaryBn : project.summaryEn;
                const imgFailed = Boolean(failedImages[project.id]);

                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -4 }}
                    className="group rounded-2xl border border-[#E4DDD4] hover:border-[#D9A96D] bg-white overflow-hidden flex flex-col transition-colors duration-200 hover:shadow-[0_18px_40px_-20px_rgba(18,37,65,0.2)]"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#EEF2F7] border-b border-[#E4DDD4]">
                      {!imgFailed ? (
                        <img
                          src={project.imageUrl}
                          alt={title}
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed(project.id)}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#122541] to-[#1B355C]">
                          <Layers className="w-8 h-8 text-[#E9BC82] mb-2" />
                          <span className="font-display text-base text-[#F8F6F5]">{title}</span>
                        </div>
                      )}
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="text-xs font-medium text-[#926932] tabular-nums mb-2">
                          {project.category} · {project.year}
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#122541] leading-snug group-hover:text-[#1D3B68] transition-colors">
                          {title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#4B5F7E]">{summary}</p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#E4DDD4] flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs text-[#4B5F7E] truncate max-w-[60%]">
                          {project.techStack}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#122541] hover:text-[#926932] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{t.projects.viewDetails}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#926932] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Case Study Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#081324]/82 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#122541] border border-[#284775] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-[#F8F6F5]"
            >
              <div className="aspect-[16/9] w-full bg-[#0D1E37] relative overflow-hidden border-b border-[#284775]">
                {!failedImages[selectedProject.id] ? (
                  <img
                    src={selectedProject.imageUrl}
                    alt={lang === 'bn' ? selectedProject.titleBn : selectedProject.titleEn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center">
                    <Code2 className="w-10 h-10 text-[#E9BC82]" />
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label={t.projects.closeModal}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#122541]/90 text-[#F8F6F5] hover:bg-[#1B355C] border border-[#D9A96D]/55 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="text-xs text-[#F2D396] tabular-nums mb-2">
                  {selectedProject.category} · {selectedProject.year}
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-medium text-[#F8F6F5]"
                >
                  {lang === 'bn' ? selectedProject.titleBn : selectedProject.titleEn}
                </h3>
                <p className="mt-3 text-base text-[#C8D4E6] leading-relaxed">
                  {lang === 'bn' ? selectedProject.summaryBn : selectedProject.summaryEn}
                </p>

                <div className="mt-6 pt-5 border-t border-[#284775]">
                  <div className="text-xs font-semibold text-[#F2D396] mb-1.5">
                    {t.projects.architectureLabel}
                  </div>
                  <p className="text-sm text-[#C8D4E6] leading-relaxed">
                    {lang === 'bn' ? selectedProject.detailsBn : selectedProject.detailsEn}
                  </p>
                </div>

                <div className="mt-5 pt-5 border-t border-[#284775]">
                  <div className="text-xs font-semibold text-[#F2D396] mb-1.5">
                    {t.projects.stackLabel}
                  </div>
                  <p className="text-sm text-[#F8F6F5]">{selectedProject.techStack}</p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E9BC82] hover:bg-[#F2D396] text-[#0D1E37] text-sm font-bold transition-colors"
                  >
                    <span>{t.projects.sourceCode}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-2.5 rounded-xl border border-[#284775] text-sm font-semibold text-[#F8F6F5] hover:bg-[#172F54] transition-colors cursor-pointer"
                  >
                    {t.projects.closeModal}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
