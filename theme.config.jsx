import { Footer } from './components/Layout/Footer';

export default {
  logo: <span style={{ fontWeight: 700 }}>Hieu Nguyen</span>,
  project: {
    link: 'https://github.com/',
  },
  docsRepositoryBase: 'https://github.com/',
  footer: {
    component: <Footer />,
  },
  useNextSeoProps() {
    return { titleTemplate: '%s – Hieu Nguyen' };
  },
};
