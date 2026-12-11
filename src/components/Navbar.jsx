import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../i18n/lang';
import { languages } from '../i18n/ui';
import { useTheme } from '../lib/theme';
import { ArrowUpRight, Close, Menu, Moon, Search, Sun } from './Icons';

const sections = ['work', 'profile', 'record', 'contact'];

export default function Navbar({ onOpenPalette }) {
  const { lang, t, switchLang } = useLang();
  const { pathname, hash } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const menuBtnRef = useRef(null);
  const mobileNavRef = useRef(null);

  const isHome = new RegExp(`^/${lang}/?$`).test(pathname);
  const isCase = new RegExp(`^/${lang}/work/`).test(pathname);
  const isCv = new RegExp(`^/${lang}/cv/?$`).test(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return undefined;

    const onScroll = () => {
      const atBottom =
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

    const desktop = window.matchMedia('(min-width: 901px)');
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
    <header className={`site-header${scrolled || open ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link
          className="brand"
          to={`/${lang}`}
          onClick={() => {
            setOpen(false);
            if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="brand-name">{t.hero.name}</span>
          <span className="brand-meta">leducisme.cv</span>
        </Link>

        <nav className="nav" aria-label={t.a11y.primaryNav}>
          {sections.map((id) => (
            <Link
              key={id}
              to={`/${lang}#${id}`}
              className={activeSection === id ? 'is-active' : undefined}
              aria-current={activeSection === id ? 'location' : undefined}
              onClick={() => handleAnchorClick(id)}
            >
              {t.nav[id]}
            </Link>
          ))}
          <Link
            to={`/${lang}/cv`}
            className={activeSection === 'cv' ? 'is-active' : undefined}
            aria-current={activeSection === 'cv' ? 'page' : undefined}
          >
            {t.nav.cv}
          </Link>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="palette-trigger"
            onClick={onOpenPalette}
            aria-label={t.a11y.openPalette}
            title={t.a11y.openPalette}
          >
            <Search width={14} height={14} />
            <kbd className="mono">⌘K</kbd>
          </button>

          <button
            type="button"
            className="icon-btn theme-btn"
            onClick={(event) => toggleTheme(event)}
            aria-label={t.a11y.theme}
            title={t.a11y.theme}
          >
            {theme === 'dark' ? <Sun /> : <Moon />}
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

          <a className="header-mail" href={`mailto:${t.contact.mail}`}>
            {t.contact.emailCta}
            <ArrowUpRight width={13} height={13} />
          </a>

          <button
            ref={menuBtnRef}
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.a11y.close : t.a11y.menu}
          >
            {open ? <Close /> : <Menu />}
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
              {sections.map((id, index) => (
                <Link
                  key={id}
                  to={`/${lang}#${id}`}
                  className={activeSection === id ? 'is-active' : undefined}
                  aria-current={activeSection === id ? 'location' : undefined}
                  onClick={() => handleAnchorClick(id)}
                >
                  <span className="mono">{String(index + 1).padStart(2, '0')}</span>
                  {t.nav[id]}
                </Link>
              ))}
              <Link
                to={`/${lang}/cv`}
                className={activeSection === 'cv' ? 'is-active' : undefined}
                aria-current={activeSection === 'cv' ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                <span className="mono">05</span>
                {t.hero.cvCta}
              </Link>
            </nav>
            <div className="mobile-foot">
              <a className="mobile-mail" href={`mailto:${t.contact.mail}`} onClick={() => setOpen(false)}>
                {t.contact.mail}
              </a>
              <button
                type="button"
                className="mobile-search-btn mono"
                onClick={() => {
                  setOpen(false);
                  onOpenPalette?.();
                }}
              >
                <Search width={13} height={13} />
                {t.nav.palette}
              </button>
            </div>
          </div>
        </>
      ) : null}
    </header>
  );
}
