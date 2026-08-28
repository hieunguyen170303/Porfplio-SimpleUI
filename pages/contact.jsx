import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import { Header } from '../components/Layout/Header';
import { Footer } from '../components/Layout/Footer';
import { ContactForm } from '../components/ContactForm';

export default function Contact() {
  const { t } = useTranslation('common');

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-lg flex-1 px-6 py-16">
        <h1 className="mb-8 font-display text-3xl font-semibold text-ink dark:text-white">
          {t('nav.contact')}
        </h1>
        <ContactForm />
      </main>

      <Footer />
    </div>
  );
}

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'])),
    },
  };
}
