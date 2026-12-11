import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { diagramSlugs } from '../data/diagrams';
import { site } from '../data/site';
import { work } from '../data/work';
import { useLang } from '../i18n/lang';
import { copyText } from '../lib/clipboard';
import { normalizeText, scoreProjectMatch } from '../lib/search';
import { useTheme } from '../lib/theme';
import { ArrowUpRight, Check, Close, Copy, FileText, GitHub, Moon, Printer, Search, Sun } from './Icons';

export default function CommandPalette({ open, onClose }) {
  const { lang, t, switchLang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedMail, setCopiedMail] = useState(false);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const returnFocusRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    returnFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = prevOverflow;
      if (returnFocusRef.current instanceof HTMLElement) {
        returnFocusRef.current.focus();
      }
    };
  }, [open]);

  const items = useMemo(() => {
    const q = normalizeText(query);

    const dossiers = work
      .map((project, idx) => ({
        project,
        idx: idx + 1,
        score: scoreProjectMatch(project, query, lang),
      }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => (q ? b.score - a.score : a.idx - b.idx))
      .slice(0, q ? 10 : 7)
      .map(({ project, idx }) => ({
        id: `work-${project.slug}`,
        group: 'dossiers',
        index: String(idx).padStart(2, '0'),
        label: project.title,
        meta: `${project.category[lang]} · ${project.year}`,
        status: project.status,
        hasMap: diagramSlugs.has(project.slug),
        run: () => {
          navigate(`/${lang}/work/${project.slug}`);
          onClose();
        },
      }));

    const navItems = [
      {
        id: 'nav-work',
        group: 'navigation',
        label: t.nav.work,
        meta: `#work · ${work.length}`,
        keywords: 'work du an projects index',
        run: () => {
          navigate(`/${lang}#work`);
          onClose();
        },
      },
      {
        id: 'nav-profile',
        group: 'navigation',
        label: t.nav.profile,
        meta: '#profile',
        keywords: 'profile ho so about capabilities',
        run: () => {
          navigate(`/${lang}#profile`);
          onClose();
        },
      },
      {
        id: 'nav-record',
        group: 'navigation',
        label: t.nav.record,
        meta: '#record',
        keywords: 'record ket qua payouts numbers',
        run: () => {
          navigate(`/${lang}#record`);
          onClose();
        },
      },
      {
        id: 'nav-contact',
        group: 'navigation',
        label: t.nav.contact,
        meta: `#contact · ${site.mail}`,
        keywords: 'contact lien he email',
        run: () => {
          navigate(`/${lang}#contact`);
          onClose();
        },
      },
      {
        id: 'nav-cv',
        group: 'navigation',
        label: t.hero.cvCta,
        meta: `/${lang}/cv`,
        icon: 'cv',
        keywords: 'cv resume dossier pdf print',
        run: () => {
          navigate(`/${lang}/cv`);
          onClose();
        },
      },
    ].filter(
      (item) =>
        !q ||
        normalizeText(`${item.label} ${item.meta} ${item.keywords}`).includes(q)
    );

    const actionItems = [
      {
        id: 'act-copy-mail',
        group: 'actions',
        label: copiedMail ? t.palette.actions.copyMailDone : t.palette.actions.copyMail,
        meta: site.mail,
        icon: copiedMail ? 'check' : 'copy',
        keywords: 'copy email mail contact clipboard sao chep',
        run: async () => {
          const ok = await copyText(site.mail);
          if (ok) {
            setCopiedMail(true);
            window.setTimeout(() => {
              setCopiedMail(false);
              onClose();
            }, 650);
          }
        },
      },
      {
        id: 'act-lang',
        group: 'actions',
        label: t.palette.actions.switchLang,
        meta: lang === 'vi' ? 'VI → EN' : 'EN → VI',
        keywords: 'language ngon ngu tieng anh vietnamese english vi en',
        run: () => {
          switchLang(lang === 'vi' ? 'en' : 'vi');
          onClose();
        },
      },
      {
        id: 'act-theme',
        group: 'actions',
        label:
          theme === 'dark' ? t.palette.actions.switchThemeLight : t.palette.actions.switchThemeDark,
        meta: theme === 'dark' ? 'DARK → LIGHT' : 'LIGHT → DARK',
        icon: theme === 'dark' ? 'sun' : 'moon',
        keywords: 'theme giao dien dark light sang toi',
        run: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'act-print',
        group: 'actions',
        label: t.palette.actions.print,
        meta: 'PDF',
        icon: 'print',
        keywords: 'print pdf in trang',
        run: () => {
          onClose();
          window.setTimeout(() => window.print(), 120);
        },
      },
      {
        id: 'act-github',
        group: 'actions',
        label: t.palette.actions.github,
        meta: site.githubHandle,
        icon: 'github',
        keywords: 'github code source repo',
        run: () => {
          window.open(site.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-llms',
        group: 'actions',
        label: t.palette.actions.llms,
        meta: '/llms.txt',
        icon: 'external',
        keywords: 'llms ai markdown machine readable index',
        run: () => {
          window.open('/llms.txt', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ].filter(
      (item) =>
        !q ||
        normalizeText(`${item.label} ${item.meta} ${item.keywords}`).includes(q)
    );

    return [...dossiers, ...navItems, ...actionItems];
  }, [query, lang, t, theme, copiedMail, navigate, onClose, switchLang, toggleTheme]);

  const safeIndex = items.length ? Math.min(activeIndex, items.length - 1) : 0;

  useEffect(() => {
    if (!open) return;
    const activeEl = listRef.current?.querySelector(`[data-index="${safeIndex}"]`);
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [safeIndex, open]);

  if (!open) return null;

  const grouped = ['dossiers', 'navigation', 'actions']
    .map((group) => ({
      group,
      entries: items
        .map((item, flatIndex) => ({ item, flatIndex }))
        .filter(({ item }) => item.group === group),
    }))
    .filter((section) => section.entries.length > 0);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    if (!items.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((current) => (current + 1) % items.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) => (current - 1 + items.length) % items.length);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(items.length - 1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      items[safeIndex]?.run();
    }
  };

  const renderIcon = (kind) => {
    switch (kind) {
      case 'copy':
        return <Copy width={14} height={14} />;
      case 'check':
        return <Check width={14} height={14} />;
      case 'sun':
        return <Sun width={14} height={14} />;
      case 'moon':
        return <Moon width={14} height={14} />;
      case 'print':
        return <Printer width={14} height={14} />;
      case 'github':
        return <GitHub width={14} height={14} />;
      case 'cv':
        return <FileText width={14} height={14} />;
      case 'external':
        return <ArrowUpRight width={14} height={14} />;
      default:
        return null;
    }
  };

  return (
    <div
      className="palette-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="palette-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={t.palette.label}
        onKeyDown={handleKeyDown}
      >
        <div className="palette-head">
          <Search width={16} height={16} className="palette-search-icon" />
          <input
            ref={inputRef}
            type="search"
            className="palette-input"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder={t.palette.placeholder}
            aria-label={t.palette.label}
            aria-autocomplete="list"
            aria-controls="palette-listbox"
            aria-activedescendant={items[safeIndex] ? `palette-opt-${items[safeIndex].id}` : undefined}
            autoComplete="off"
            spellCheck="false"
          />
          <button
            type="button"
            className="palette-close"
            onClick={onClose}
            aria-label={t.a11y.close}
          >
            <Close width={14} height={14} />
          </button>
        </div>

        <div className="palette-list" id="palette-listbox" role="listbox" ref={listRef}>
          {grouped.length === 0 ? (
            <p className="palette-empty">{t.palette.empty}</p>
          ) : (
            grouped.map(({ group, entries }) => (
              <div className="palette-group" key={group}>
                <p className="palette-group-title eyebrow">{t.palette.groups[group]}</p>
                {entries.map(({ item, flatIndex }) => {
                  const isActive = flatIndex === safeIndex;
                  return (
                    <button
                      key={item.id}
                      id={`palette-opt-${item.id}`}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      data-index={flatIndex}
                      className={`palette-item${isActive ? ' is-active' : ''}`}
                      onMouseEnter={() => setActiveIndex(flatIndex)}
                      onClick={() => item.run()}
                    >
                      <span className="palette-item-lead">
                        {item.index ? (
                          <span className="palette-index mono">{item.index}</span>
                        ) : (
                          <span className="palette-icon">{renderIcon(item.icon)}</span>
                        )}
                        <span className="palette-label">{item.label}</span>
                        {item.hasMap ? (
                          <span className="specimen-tag">{t.work.badges.diagram}</span>
                        ) : null}
                      </span>

                      <span className="palette-item-tail mono">
                        {item.status ? (
                          <span className={`status-dot-inline status-${item.status}`} aria-hidden="true" />
                        ) : null}
                        <span>{item.meta}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <footer className="palette-foot mono">
          <span>{t.palette.hintNav}</span>
          <span>{t.palette.hintSelect}</span>
          <span>{t.palette.hintClose}</span>
        </footer>
      </div>
    </div>
  );
}
