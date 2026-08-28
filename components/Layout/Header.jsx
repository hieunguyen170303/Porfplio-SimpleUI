import Link from 'next/link';
import { useTranslation } from 'next-i18next';
import { LanguageSwitcher } from '../LanguageSwitcher';

export function Header() {
  const { t } = useTranslation('common');

  return (
    <header className="flex items-center justify-between border-b border-black/5 px-6 py-4 dark:border-white/10">
      <Link href="/" className="font-display text-lg font-semibold text-ink dark:text-white">
        Hieu Nguyen
      </Link>

      <nav className="flex items-center gap-6 text-sm font-medium text-ink/70 dark:text-white/70">
        <Link href="/about" className="hover:text-ink dark:hover:text-white">
          {t('nav.about')}
        </Link>
        <Link href="/contact" className="hover:text-ink dark:hover:text-white">
          {t('nav.contact')}
        </Link>
        <LanguageSwitcher />
      </nav>
    </header>
  );
}
