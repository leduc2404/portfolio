import { useEffect } from 'react';
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom';
import SiteLayout from './components/SiteLayout';
import { directoryByGoSlug } from './data/directory';
import { workBySlug } from './data/work';
import LangProvider from './i18n/LangProvider';
import { useLang } from './i18n/lang';
import CaseStudyPage from './pages/CaseStudyPage';
import CvPage from './pages/CvPage';
import Home from './pages/Home';
import HubPage from './pages/HubPage';
import NotFound from './pages/NotFound';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const scrollToTarget = () => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ block: 'start' });
          return true;
        }
        return false;
      };

      if (scrollToTarget()) return undefined;
      const frame = window.requestAnimationFrame(scrollToTarget);
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const main = document.getElementById('main');
    if (main) main.focus({ preventScroll: true });
    return undefined;
  }, [pathname, hash]);

  return null;
}

function LegacyProjectRedirect() {
  const { lang } = useLang();
  const { slug } = useParams();
  return <Navigate to={`/${lang}/work/${slug}`} replace />;
}

function LegacyToVietnamese() {
  const { slug } = useParams();
  return <Navigate to={`/vi/work/${slug}`} replace />;
}

function ShortSlugRedirect() {
  const { slug } = useParams();
  if (slug && workBySlug(slug)) {
    return <Navigate to={`/vi/work/${slug}`} replace />;
  }
  return <Navigate to="/vi" replace />;
}

function GoRedirect() {
  const { slug } = useParams();
  const entry = directoryByGoSlug(slug);

  useEffect(() => {
    if (entry?.target) {
      window.location.replace(entry.target);
    }
  }, [entry]);

  if (!entry) return <Navigate to="/vi" replace />;

  return (
    <main className="container" style={{ paddingTop: '4rem', fontFamily: 'var(--font-mono)' }}>
      <p>
        Đang chuyển tới <a href={entry.target}>{entry.target}</a>…
      </p>
    </main>
  );
}

export default function AppRoutes() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route
          path="/:lang"
          element={
            <LangProvider>
              <SiteLayout />
            </LangProvider>
          }
        >
          <Route index element={<Home />} />
          <Route path="work/hoctap" element={<Navigate to="../work/quitz" replace />} />
          <Route path="work/:slug" element={<CaseStudyPage />} />
          <Route path="projects/:slug" element={<LegacyProjectRedirect />} />
          <Route path="cv" element={<CvPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/hub" element={<HubPage />} />
        <Route path="/hubs" element={<Navigate to="/hub" replace />} />
        <Route path="/go/:slug" element={<GoRedirect />} />
        <Route path="/cv" element={<Navigate to="/vi/cv" replace />} />
        <Route path="/projects/:slug" element={<LegacyToVietnamese />} />
        <Route path="/" element={<Navigate to="/vi" replace />} />
        <Route path="/:slug" element={<ShortSlugRedirect />} />
        <Route path="*" element={<Navigate to="/vi" replace />} />
      </Routes>
    </>
  );
}
