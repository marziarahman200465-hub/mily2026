import { MRMonogram } from './MRMonogram';
import type { TranslationContent } from '../i18n/translations';

interface FooterProps {
  t: TranslationContent;
  brandName: string;
  onOpenAdmin: () => void;
}

export function Footer({ t, brandName, onOpenAdmin }: FooterProps) {
  return (
    <footer className="bg-[#0B192E] border-t border-[#284775] py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C8D4E6]">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
          <MRMonogram variant="badge" size={26} className="shrink-0" />
          <span className="font-medium text-[#F8F6F5]">© 2026 {brandName}</span>
          <span aria-hidden="true">·</span>
          <span>{t.footer.tagline}</span>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="font-semibold text-[#F2D396] hover:text-[#FDECBE] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {t.footer.adminLink}
          </button>
        </div>
      </div>
    </footer>
  );
}
