import { motion } from 'motion/react';
import type { TranslationContent } from '../i18n/translations';

interface SkillsSectionProps {
  t: TranslationContent;
}

export function SkillsSection({ t }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="py-20 lg:py-28 bg-[#122541] border-y border-[#284775]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F2D396] mb-2">{t.skills.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F8F6F5] headline-balance">
              {t.skills.title}
            </h2>
            <p className="mt-3 text-base text-[#C8D4E6] leading-relaxed">{t.skills.subtitle}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.skills.items.map((skill, idx) => (
              <motion.div
                key={skill.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="group relative bg-[#172F54] border border-[#284775] hover:border-[#E9BC82]/70 rounded-2xl p-6 transition-colors duration-200 overflow-hidden h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#C8D4E6] mb-3">
                    <span>
                      {skill.index} · {skill.category}
                    </span>
                    <span className="font-semibold text-[#F2D396] tabular-nums">{skill.level}</span>
                  </div>
                  <h3 className="font-display text-xl font-medium text-[#F8F6F5] group-hover:text-[#FDECBE] transition-colors">
                    {skill.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C8D4E6]">
                    {skill.description}
                  </p>
                </div>
                {/* Animated Satin Champagne-Gold Sweep on Hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#B1884E] via-[#E9BC82] to-[#FDECBE] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />
              </motion.div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[#284775] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <span className="text-sm font-semibold text-[#F8F6F5]">{t.skills.workflowTitle}</span>
            <p className="text-sm text-[#C8D4E6]">{t.skills.workflowItems.join(' · ')}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
