import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../i18n/lang';
import { languages } from '../i18n/ui';
import { useTheme } from '../lib/theme';
import { Close, Menu, Moon, Sun } from './Icons';

const sections = ['work', 'profile', 'contact'];

export default function Navbar() {
  const { lang, t, switchLang } = useLang();
  const { pathname, hash } = useLocation();
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const menuBtnRef = useRef(null);
  const mobileNavRef = useRef(null);

  const isHome = new RegExp(`^/${lang}/?$`).test(pathname);
  const isCase = new RegExp(`^/${lang}/work/`).test(pathname);
  const isCv = new RegExp(`^/${lang}/cv/?$`).test(pathname);

  useEffect(() => {
    if (!isHome) return undefined;

    const onScroll = () => {
      const atBottom =
        window.scrollY > 80 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (atBottom) {
        setActive('contact');
        return;
      }

      let current = '';
      sections.forEach((id) => {
        const node = document.getElementById(id);
        if (node && node.getBoundingClientRect().top <= 160) current = id;
      });
      setActive(current);
    };

    const frame = window.requestAnimationFrame(onScroll);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isHome]);

  const activeSection = isHome ? active : isCase ? 'work' : isCv ? 'cv' : '';

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    const desktop = window.matchMedia('(min-width: 961px)');
    const onDesktop = (event) => {
      if (event.matches) setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onDesktop);

    const frame = window.requestAnimationFrame(() => {
      mobileNavRef.current?.querySelector('a')?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onDesktop);
    };
  }, [open]);

  const handleAnchorClick = (id) => {
    setOpen(false);
    if (isHome && hash === `#${id}`) {
      const target = document.getElementById(id);
      target?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link
          className="brand"
          to={`/${lang}`}
          onClick={() => {
            setOpen(false);
            if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="brand-name">LEDUCISME.CV</span>
          <span className="brand-sep" aria-hidden="true">·</span>
          <span className="brand-tag">{t.nav.manifestTag}</span>
        </Link>

        <nav className="nav" aria-label={t.a11y.primaryNav}>
          <Link
            to={`/${lang}#work`}
            className={activeSection === 'work' ? 'is-active' : undefined}
            aria-current={activeSection === 'work' ? 'location' : undefined}
            onClick={() => handleAnchorClick('work')}
          >
            {t.nav.work}
          </Link>
          <Link
            to={`/${lang}#profile`}
            className={activeSection === 'profile' ? 'is-active' : undefined}
            aria-current={activeSection === 'profile' ? 'location' : undefined}
            onClick={() => handleAnchorClick('profile')}
          >
            {t.nav.profile}
          </Link>
          <Link
            to={`/${lang}/cv`}
            className={activeSection === 'cv' ? 'is-active' : undefined}
            aria-current={activeSection === 'cv' ? 'page' : undefined}
          >
            {t.nav.cv}
          </Link>
          <Link
            to={`/${lang}#contact`}
            className={activeSection === 'contact' ? 'is-active' : undefined}
            aria-current={activeSection === 'contact' ? 'location' : undefined}
            onClick={() => handleAnchorClick('contact')}
          >
            {t.nav.contact}
          </Link>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="theme-btn"
            onClick={(event) => toggleTheme(event)}
            aria-label={t.a11y.theme}
            title={t.a11y.theme}
          >
            {theme === 'dark' ? <Sun width={14} height={14} /> : <Moon width={14} height={14} />}
            <span className="theme-label">{theme === 'dark' ? t.a11y.light : t.a11y.dark}</span>
          </button>

          <div className="lang" role="group" aria-label={t.a11y.lang}>
            {languages.map((item) => (
              <button
                key={item.code}
                type="button"
                aria-pressed={lang === item.code}
                onClick={() => switchLang(item.code)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            ref={menuBtnRef}
            type="button"
            className="menu-btn"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.a11y.close : t.a11y.menu}
          >
            {open ? <Close width={16} height={16} /> : <Menu width={16} height={16} />}
          </button>
        </div>
      </div>

      {open ? (
        <>
          <div className="mobile-backdrop" aria-hidden="true" onClick={() => setOpen(false)} />
          <div
            className="mobile-menu"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.a11y.primaryNav}
          >
            <nav className="mobile-nav" ref={mobileNavRef} aria-label={t.a11y.primaryNav}>
              <Link
                to={`/${lang}#work`}
                className={activeSection === 'work' ? 'is-active' : undefined}
                aria-current={activeSection === 'work' ? 'location' : undefined}
                onClick={() => handleAnchorClick('work')}
              >
                {t.nav.work}
              </Link>
              <Link
                to={`/${lang}#profile`}
                className={activeSection === 'profile' ? 'is-active' : undefined}
                aria-current={activeSection === 'profile' ? 'location' : undefined}
                onClick={() => handleAnchorClick('profile')}
              >
                {t.nav.profile}
              </Link>
              <Link
                to={`/${lang}/cv`}
                className={activeSection === 'cv' ? 'is-active' : undefined}
                aria-current={activeSection === 'cv' ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {t.nav.cv}
              </Link>
              <Link
                to={`/${lang}#contact`}
                className={activeSection === 'contact' ? 'is-active' : undefined}
                aria-current={activeSection === 'contact' ? 'location' : undefined}
                onClick={() => handleAnchorClick('contact')}
              >
                {t.nav.contact}
              </Link>
            </nav>
            <div className="mobile-foot">
              <a className="mobile-mail mono" href={`mailto:${t.contact.mail}`} onClick={() => setOpen(false)}>
                {t.contact.mail}
              </a>
            </div>
          </div>
        </>
      ) : null}
    </header>
  );
}
