import { motion } from 'motion/react';
import type { Language, SiteProfile } from '../types/portfolio';
import type { TranslationContent } from '../i18n/translations';

interface AboutSectionProps {
  t: TranslationContent;
  lang: Language;
  profile: SiteProfile;
}

export function AboutSection({ t, lang, profile }: AboutSectionProps) {
  const title = lang === 'bn' ? profile.aboutTitleBn : profile.aboutTitleEn;
  const paragraphs = lang === 'bn' ? profile.bioBn : profile.bioEn;

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F8F6F5] text-[#122541]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-sm font-semibold text-[#926932] mb-2">{t.about.kicker}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#122541] max-w-2xl headline-balance">
            {title}
          </h2>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5 text-base leading-[1.78] text-[#2B405E]">
              {paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <div className="lg:col-span-5 divide-y divide-[#E4DDD4] border-y border-[#E4DDD4]">
              {t.about.highlights.map((item, index) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-5 first:pt-4 last:pb-4 group"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-sm font-bold text-[#926932] tabular-nums transition-transform duration-200 group-hover:translate-x-0.5">
                      {item.number}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-[#122541] group-hover:text-[#1D3B68] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5F7E]">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
