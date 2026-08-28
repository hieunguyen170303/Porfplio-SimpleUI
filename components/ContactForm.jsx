import { useTranslation } from 'next-i18next';
import { useContactForm } from '../hooks/useContactForm';

export function ContactForm() {
  const { t } = useTranslation('common');
  const { values, status, errorMessage, handleChange, handleSubmit } = useContactForm();

  if (status === 'success') {
    return (
      <p className="rounded-xl bg-accentSoft/50 p-4 text-sm text-accent dark:bg-accent/10">
        {t('contact.success')}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-medium text-ink dark:text-white">
          {t('contact.name')}
        </label>
        <input
          id="name"
          type="text"
          required
          value={values.name}
          onChange={handleChange('name')}
          className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:border-accent dark:border-white/10 dark:bg-white/5"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-medium text-ink dark:text-white">
          {t('contact.email')}
        </label>
        <input
          id="email"
          type="email"
          required
          value={values.email}
          onChange={handleChange('email')}
          className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:border-accent dark:border-white/10 dark:bg-white/5"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-medium text-ink dark:text-white">
          {t('contact.message')}
        </label>
        <textarea
          id="message"
          required
          rows={4}
          value={values.message}
          onChange={handleChange('message')}
          className="resize-none rounded-lg border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:border-accent dark:border-white/10 dark:bg-white/5"
        />
      </div>

      {status === 'error' && (
        <p className="text-sm text-red-600 dark:text-red-400">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50 dark:bg-white dark:text-ink"
      >
        {status === 'submitting' ? t('contact.sending') : t('contact.send')}
      </button>
    </form>
  );
}
