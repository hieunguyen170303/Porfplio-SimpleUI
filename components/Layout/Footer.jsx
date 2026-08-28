import { useTranslation } from 'next-i18next';

export function Footer() {
  const { t } = useTranslation('common');
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/5 px-6 py-8 text-sm text-ink/60 dark:border-white/10 dark:text-white/60">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p>
          © {year} Hieu Nguyen — {t('footer.tagline')}
        </p>
        <div className="flex gap-4">
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="hover:text-ink dark:hover:text-white">
            GitHub
          </a>
          <a href="mailto:hieu.nguyenminh.cit21@eiu.edu.vn" className="hover:text-ink dark:hover:text-white">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
