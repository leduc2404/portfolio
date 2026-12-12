import { Outlet } from 'react-router-dom';
import { useLang } from '../i18n/lang';
import Footer from './Footer';
import Navbar from './Navbar';

export default function SiteLayout() {
  const { t } = useLang();

  return (
    <>
      <a className="skip-link" href="#main">
        {t.a11y.skip}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
