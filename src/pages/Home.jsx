import Contact from '../components/Contact';
import Hero from '../components/Hero';
import Profile from '../components/Profile';
import WorkIndex from '../components/WorkIndex';
import { personJsonLd } from '../data/site';
import { useLang } from '../i18n/lang';
import { useMeta } from '../lib/useMeta';

export default function Home() {
  const { lang, t } = useLang();
  useMeta({
    title: t.meta.homeTitle,
    description: t.meta.homeDescription,
    path: `/${lang}`,
    lang,
    type: 'website',
    image: '/og/home.png',
    imageAlt: t.meta.homeTitle,
    jsonLd: personJsonLd,
  });

  return (
    <>
      <Hero />
      <WorkIndex />
      <Profile />
      <Contact />
    </>
  );
}
