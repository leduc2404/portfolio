import { useCallback, useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useLang } from '../i18n/lang';
import CommandPalette from './CommandPalette';
import Footer from './Footer';
import Navbar from './Navbar';
import ScrollProgress from './ScrollProgress';

const isEditableTarget = (target) => {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
};

export default function SiteLayout() {
  const { t } = useLang();
  const [paletteOpen, setPaletteOpen] = useState(false);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((value) => !value);
        return;
      }

      if (
        event.key === '/' &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !paletteOpen &&
        !isEditableTarget(event.target)
      ) {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [paletteOpen]);

  return (
    <>
      <ScrollProgress />
      <a className="skip-link" href="#main">
        {t.a11y.skip}
      </a>
      <Navbar onOpenPalette={openPalette} />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer onOpenPalette={openPalette} />
      {paletteOpen ? <CommandPalette open={paletteOpen} onClose={closePalette} /> : null}
    </>
  );
}
