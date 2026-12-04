import { useEffect, useRef } from 'react';
import { useLanguage, Language } from '../i18n/LanguageContext';

export function LanguageSwitcher({ mobile = false, compact = false, dark = false }: { mobile?: boolean; compact?: boolean; dark?: boolean }) {
  const { language, setLanguage } = useLanguage();
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (!mobile) return;
    const closeOnOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) {
        menuRef.current?.removeAttribute('open');
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuRef.current?.open) {
        menuRef.current.removeAttribute('open');
        menuRef.current.querySelector('summary')?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOnOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [mobile]);

  if (mobile) {
    return (
      <details ref={menuRef} className="language-picker relative shrink-0 group/language">
        <summary
          aria-label={language === 'en' ? 'Choose language' : 'Pilih bahasa'}
          className={`list-none min-h-11 flex items-center gap-1.5 px-2 cursor-pointer ${dark ? 'text-white/90 hover:text-white' : 'text-black/75 hover:text-black'} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2`}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <ellipse cx="12" cy="12" rx="4" ry="9" />
            <path d="M3 12h18" />
          </svg>
          <span className={compact ? 'sr-only' : 'text-[11px] font-semibold tracking-wider'}>{language.toUpperCase()}</span>
          <svg className={compact ? 'hidden' : 'transition-transform group-open/language:rotate-180'} width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="m3 4.5 3 3 3-3" />
          </svg>
        </summary>
        <div className={`absolute top-full ${compact ? 'left-0' : '-right-4'} mt-2 w-56 max-w-[calc(100vw-2rem)] border border-black/10 bg-white text-black p-2`}>
          <p className="px-3 pt-2 pb-3 text-[10px] uppercase tracking-[0.18em] text-black/45">
            {language === 'en' ? 'Select language' : 'Pilih bahasa'}
          </p>
          {(['en', 'id'] as const).map(option => (
            <button
              key={option}
              type="button"
              aria-pressed={language === option}
              onClick={() => {
                setLanguage(option);
                menuRef.current?.removeAttribute('open');
                menuRef.current?.querySelector('summary')?.focus();
              }}
              className={`min-h-12 w-full flex items-center gap-3 px-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-black ${language === option ? 'bg-black text-white' : 'text-black/70 hover:bg-neutral-100'}`}
            >
              <span className="text-[10px] font-mono tracking-wider opacity-60">{option.toUpperCase()}</span>
              <span className="flex-1 text-sm font-medium">{option === 'en' ? 'English' : 'Bahasa Indonesia'}</span>
              {language === option && (
                <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m4 10 4 4 8-8" /></svg>
              )}
            </button>
          ))}
        </div>
      </details>
    );
  }
  return (
    <select
      aria-label={language === 'en' ? 'Language' : 'Bahasa'}
      value={language}
      onChange={event => setLanguage(event.target.value as Language)}
      className={`min-h-11 max-w-[105px] border px-1 text-base lg:text-xs cursor-pointer ${dark ? 'bg-black text-white border-white/40' : 'bg-transparent border-black/15'}`}
      style={{ colorScheme: dark ? 'dark' : 'light' }}
    >
      <option value="en">English</option>
      <option value="id">Indonesia</option>
    </select>
  );
}
