import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Check, Copy, GitHub, Moon, Sun } from '../components/Icons';
import { directoryGroups, directoryItems } from '../data/directory';
import { site } from '../data/site';
import { copyText } from '../lib/clipboard';
import { useTheme } from '../lib/theme';
import { useMeta } from '../lib/useMeta';

export default function HubPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState('all');
  const [showPrivate, setShowPrivate] = useState(() => searchParams.get('all') === '1');
  const [copiedId, setCopiedId] = useState('');
  const inputRef = useRef(null);
  const timerRef = useRef(0);
  const { theme, toggleTheme } = useTheme();

  useMeta({
    title: 'Hub — Danh bạ điều phối | leducisme.cv',
    description: 'Unlisted personal launcher & shortlink hub for leducisme.cv.',
    path: '/hub',
    lang: 'vi',
    noindex: true,
  });

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const visibleItems = useMemo(
    () => (showPrivate ? directoryItems : directoryItems.filter((item) => !item.private)),
    [showPrivate]
  );

  const visibleGroups = useMemo(
    () =>
      directoryGroups.filter((group) =>
        visibleItems.some((item) => item.group === group.id)
      ),
    [visibleItems]
  );

  const resolvedGroup =
    activeGroup === 'all' || visibleGroups.some((g) => g.id === activeGroup)
      ? activeGroup
      : 'all';

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return visibleItems.filter((item) => {
      if (resolvedGroup !== 'all' && item.group !== resolvedGroup) return false;
      if (!q) return true;
      const haystack = [
        item.title,
        item.note,
        item.shortPath,
        item.goSlug || '',
        item.target,
        item.lang || '',
        item.group,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [visibleItems, resolvedGroup, query]);

  const groupedSections = useMemo(() => {
    const map = new Map();
    for (const item of filteredItems) {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group).push(item);
    }
    return directoryGroups
      .filter((group) => map.has(group.id))
      .map((group) => ({ ...group, items: map.get(group.id) }));
  }, [filteredItems]);

  useEffect(() => {
    const onKeyDown = (event) => {
      const target = event.target;
      const isEditing =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      if (event.key === '/' && !isEditing && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        inputRef.current?.focus();
      } else if (event.key === 'Escape' && isEditing) {
        setQuery('');
        inputRef.current?.blur();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openHref = (item) =>
    item.mode === 'proxy' ? `${site.url}${item.shortPath}` : item.target;

  const shortFullUrl = (item) => `${site.url}${item.shortPath}`;

  const handleCopy = async (item) => {
    const ok = await copyText(shortFullUrl(item));
    if (!ok) return;
    setCopiedId(item.id);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopiedId(''), 1800);
  };

  const handleSearchKeyDown = (event) => {
    if (event.key === 'Enter' && filteredItems.length > 0) {
      event.preventDefault();
      window.open(openHref(filteredItems[0]), '_blank', 'noopener,noreferrer');
    }
  };

  const privateCount = directoryItems.filter((item) => item.private).length;
  const proxyCount = visibleItems.filter((item) => item.mode === 'proxy').length;
  const goCount = visibleItems.filter((item) => item.mode === 'redirect').length;

  return (
    <div className="hub-shell">
      <header className="hub-topbar">
        <div className="container hub-topbar-inner">
          <div className="hub-brand mono">
            <Link to="/vi" className="hub-brand-link">
              LEDUCISME.CV
            </Link>
            <span className="hub-brand-sep" aria-hidden="true">
              ·
            </span>
            <span className="hub-brand-sub">/HUB</span>
          </div>

          <nav className="hub-nav" aria-label="Điều hướng hồ sơ">
            <Link to="/vi" className="hub-nav-link mono">
              Portfolio
              <ArrowUpRight width={12} height={12} />
            </Link>
            <Link to="/vi/cv" className="hub-nav-link mono">
              CV A4
              <ArrowUpRight width={12} height={12} />
            </Link>
            <button
              type="button"
              className="theme-btn hub-theme-btn"
              onClick={(event) => toggleTheme(event)}
              aria-label="Đổi giao diện"
              title="Đổi giao diện"
            >
              {theme === 'dark' ? <Sun width={14} height={14} /> : <Moon width={14} height={14} />}
              <span className="theme-label">{theme === 'dark' ? 'Sáng' : 'Tối'}</span>
            </button>
          </nav>
        </div>
      </header>

      <main className="hub-main container" id="main" tabIndex={-1}>
        <section className="hub-hero">
          <div>
            <p className="hub-kicker mono">UNLISTED ROUTING MANIFEST · NOINDEX</p>
            <h1 className="hub-title">Danh bạ dự án &amp; link rút gọn</h1>
            <p className="hub-sub">
              Trang điều phối ẩn (không gắn vào Portfolio/CV và chặn index): mở nhanh các web app{' '}
              <code>leducisme.cv/&lt;app&gt;</code>, kho GitHub và link rút gọn{' '}
              <code>/go/&lt;slug&gt;</code>.
            </p>
          </div>

          <dl className="hub-stats mono">
            <div>
              <dt>Hiển thị</dt>
              <dd>{visibleItems.length}</dd>
            </div>
            <div>
              <dt>Subpath Proxy</dt>
              <dd>{proxyCount}</dd>
            </div>
            <div>
              <dt>Shortlink /go</dt>
              <dd>{goCount}</dd>
            </div>
          </dl>
        </section>

        <section className="hub-controls" aria-label="Lọc danh bạ">
          <div className="hub-search-row">
            <label htmlFor="hub-search" className="sr-only">
              Tìm dự án hoặc link rút gọn
            </label>
            <input
              ref={inputRef}
              id="hub-search"
              type="search"
              className="hub-search-input mono"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Tìm theo tên, /go/slug, nhóm hoặc công nghệ... (nhấn / để gõ, Enter để mở)"
            />

            {privateCount > 0 ? (
              <button
                type="button"
                className={`btn-secondary hub-private-btn mono${showPrivate ? ' is-on' : ''}`}
                aria-pressed={showPrivate}
                onClick={() => setShowPrivate((v) => !v)}
              >
                {showPrivate ? 'Ẩn mục riêng tư' : `Hiện mục riêng tư (+${privateCount})`}
              </button>
            ) : null}
          </div>

          <div className="hub-tabs" role="tablist" aria-label="Nhóm dự án">
            <button
              type="button"
              role="tab"
              aria-selected={resolvedGroup === 'all'}
              className={`hub-tab mono${resolvedGroup === 'all' ? ' is-active' : ''}`}
              onClick={() => setActiveGroup('all')}
            >
              Tất cả ({visibleItems.length})
            </button>

            {visibleGroups.map((group) => {
              const count = visibleItems.filter((item) => item.group === group.id).length;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={resolvedGroup === group.id}
                  className={`hub-tab mono${resolvedGroup === group.id ? ' is-active' : ''}`}
                  onClick={() => setActiveGroup(group.id)}
                >
                  {group.label} ({count})
                </button>
              );
            })}
          </div>
        </section>

        {groupedSections.length === 0 ? (
          <div className="hub-empty">
            <p className="mono">Không tìm thấy mục nào khớp với “{query}”.</p>
            <button type="button" className="btn-secondary mono" onClick={() => setQuery('')}>
              Xoá bộ lọc
            </button>
          </div>
        ) : (
          <div className="hub-groups">
            {groupedSections.map((group) => (
              <section key={group.id} className="hub-group" aria-labelledby={`hub-g-${group.id}`}>
                <div className="hub-group-head">
                  <h2 id={`hub-g-${group.id}`} className="hub-group-title mono">
                    {group.label}
                  </h2>
                  <span className="hub-group-count mono">{group.items.length} mục</span>
                </div>

                <ul className="hub-list">
                  {group.items.map((item) => {
                    const isCopied = copiedId === item.id;
                    return (
                      <li key={item.id} className="hub-row">
                        <div className="hub-row-badges mono">
                          <span
                            className={`hub-badge ${
                              item.mode === 'proxy' ? 'is-proxy' : 'is-go'
                            }`}
                          >
                            {item.mode === 'proxy' ? 'PROXY' : 'GO'}
                          </span>
                          {item.private ? <span className="hub-badge is-private">RIÊNG TƯ</span> : null}
                        </div>

                        <div className="hub-row-main">
                          <div className="hub-row-title-line">
                            <h3 className="hub-row-title">{item.title}</h3>
                            {item.lang ? <span className="hub-row-lang mono">{item.lang}</span> : null}
                          </div>
                          <p className="hub-row-note">{item.note}</p>
                        </div>

                        <div className="hub-row-path mono">
                          <span>leducisme.cv{item.shortPath}</span>
                        </div>

                        <div className="hub-row-actions">
                          <a
                            href={openHref(item)}
                            target="_blank"
                            rel="noreferrer"
                            className="hub-action-open mono"
                          >
                            <span>Mở</span>
                            <ArrowUpRight width={13} height={13} />
                          </a>

                          <button
                            type="button"
                            className={`copy-btn is-compact${isCopied ? ' is-copied' : ''}`}
                            onClick={() => handleCopy(item)}
                            aria-label={`Sao chép ${shortFullUrl(item)}`}
                          >
                            {isCopied ? <Check width={12} height={12} /> : <Copy width={12} height={12} />}
                            <span>{isCopied ? 'Đã chép' : 'Chép'}</span>
                          </button>

                          {item.repo && (!item.repoPrivate || showPrivate) ? (
                            <a
                              href={item.repo}
                              target="_blank"
                              rel="noreferrer"
                              className="hub-action-repo mono"
                              aria-label={`GitHub repo cho ${item.title}`}
                              title={item.repoPrivate ? 'Mở GitHub repo riêng tư' : 'Mở GitHub repo'}
                            >
                              <GitHub width={14} height={14} />
                              <span className="hub-repo-label">{item.repoPrivate ? 'Private' : 'Repo'}</span>
                            </a>
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        )}
      </main>

      <footer className="hub-footer">
        <div className="container hub-footer-inner mono">
          <span>Quản lý tập trung trong src/data/directory.js · chạy npm run sync:routes để đồng bộ vercel.json</span>
          <Link to="/vi">← Về Portfolio chính</Link>
        </div>
      </footer>
    </div>
  );
}
