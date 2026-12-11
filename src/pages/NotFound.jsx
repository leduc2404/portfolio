import { Link } from 'react-router-dom';
import { ArrowRight } from '../components/Icons';
import { useLang } from '../i18n/lang';
import { useMeta } from '../lib/useMeta';
import { personJsonLd } from '../data/site';

export default function NotFound() {
  const { lang, t } = useLang();
  useMeta({
    title: t.meta.notFoundTitle,
    description: t.notFound.body,
    path: `/${lang}`,
    lang,
    image: '/og/home.png',
    imageAlt: t.meta.homeTitle,
    jsonLd: personJsonLd,
    noindex: true,
  });

  return (
    <section className="nf">
      <div className="container">
        <p className="eyebrow">{t.notFound.code}</p>
        <h1 className="nf-title">{t.notFound.title}</h1>
        <p className="nf-body">{t.notFound.body}</p>
        <Link className="link-arrow" to={`/${lang}`}>
          {t.notFound.home}
          <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
