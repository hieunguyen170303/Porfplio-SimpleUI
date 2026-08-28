import { useRouter } from 'next/router';

const LOCALES = [
  { code: 'vi', label: 'VI' },
  { code: 'en', label: 'EN' },
];

export function LanguageSwitcher() {
  const router = useRouter();

  function switchTo(locale) {
    router.push({ pathname: router.pathname, query: router.query }, router.asPath, {
      locale,
    });
  }

  return (
    <div className="flex items-center gap-1 rounded-full border border-black/10 p-0.5 text-xs font-medium dark:border-white/10">
      {LOCALES.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          onClick={() => switchTo(code)}
          className={`rounded-full px-2 py-1 transition-colors ${
            router.locale === code
              ? 'bg-ink text-white dark:bg-white dark:text-ink'
              : 'text-ink/60 hover:text-ink dark:text-white/60 dark:hover:text-white'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
