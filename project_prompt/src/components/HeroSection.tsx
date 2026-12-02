import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { Language, SiteProfile } from '../types/portfolio';
import type { TranslationContent } from '../i18n/translations';

interface HeroSectionProps {
  t: TranslationContent;
  lang: Language;
  profile: SiteProfile;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function HeroSection({ t, lang, profile }: HeroSectionProps) {
  const name = lang === 'bn' ? profile.nameBn : profile.nameEn;
  const kicker = lang === 'bn' ? profile.roleKickerBn : profile.roleKickerEn;
  const headline = lang === 'bn' ? profile.heroHeadlineBn : profile.heroHeadlineEn;
  const lead = lang === 'bn' ? profile.heroLeadBn : profile.heroLeadEn;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#173157] via-[#122541] to-[#0D1E37] border-b border-[#284775]"
    >
      {/* Subtle drifting ambient satin champagne gold aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[12%] w-[520px] h-[520px] rounded-full bg-[#E9BC82]/14 blur-[130px] animate-gold-aura"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[6%] w-[380px] h-[380px] rounded-full bg-[#1E477A]/20 blur-[120px]"
      />

      {/* Visiting Card Stepped Diagonal Gold Corner Geometry */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 260"
        fill="none"
        className="pointer-events-none hidden lg:block absolute top-0 right-0 w-60 h-60 opacity-45"
      >
        <path d="M56 0 L118 62 L134 68 L260 194" stroke="#E9BC82" strokeWidth="1.4" />
        <path d="M112 0 L260 148" stroke="#D9A96D" strokeWidth="0.9" strokeOpacity="0.55" />
      </svg>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 lg:pt-24 lg:pb-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.p variants={itemVariants} className="text-sm font-semibold text-[#F2D396] mb-4">
            {kicker}
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="font-display text-5xl sm:text-6xl lg:text-[4.65rem] font-bold leading-[1.06] tracking-tight text-[#F8F6F5] headline-balance"
          >
            {name}
          </motion.h1>

          {/* Signature Visiting Card Gold Diamond Rule */}
          <motion.div variants={itemVariants} className="mt-5 flex items-center gap-3">
            <span className="h-px w-16 bg-[#E9BC82]" />
            <span className="w-2 h-2 rotate-45 bg-[#E9BC82]" />
            <span className="h-px w-16 bg-gradient-to-r from-[#E9BC82] to-transparent" />
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-5 font-display text-xl sm:text-2xl lg:text-[1.75rem] font-medium leading-snug text-[#FDECBE] max-w-3xl headline-balance"
          >
            {headline}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-4 text-base sm:text-lg leading-relaxed text-[#C8D4E6] max-w-2xl"
          >
            {lead}
          </motion.p>

          <motion.div variants={itemVariants} className="mt-9 flex flex-wrap items-center gap-4">
            <motion.a
              href="#projects"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#E9BC82] hover:bg-[#F2D396] text-[#0D1E37] text-sm font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDECBE] whitespace-nowrap shrink-0"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center px-7 py-3.5 rounded-xl bg-[#162D4E] border border-[#D9A96D]/55 hover:border-[#FDECBE] text-[#F8F6F5] hover:text-[#FDECBE] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {t.hero.secondaryCta}
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Full-width 4-column metric strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 pt-8 border-t border-[#284775] grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {t.hero.metrics.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="font-display text-xl sm:text-2xl font-semibold text-[#F8F6F5] tabular-nums">
                {item.value}
              </div>
              <div className="text-xs sm:text-sm text-[#C8D4E6]">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
