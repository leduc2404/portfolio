import { useEffect, useMemo } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { LangContext, resolveLang } from './lang';
import { ui } from './ui';

export default function LangProvider({ children }) {
  const { lang: rawLang } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const lang = resolveLang(rawLang);

  useEffect(() => {
    if (rawLang && rawLang !== lang) {
      navigate(`/${lang}`, { replace: true });
    }
  }, [rawLang, lang, navigate]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      t: ui[lang],
      switchLang: (nextLang) => {
        const path = location.pathname.replace(/^\/(en|vi)(?=\/|$)/, '');
        navigate(`/${nextLang}${path}${location.hash}`, { replace: true });
      },
    }),
    [lang, location.pathname, location.hash, navigate]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}
