import { useLanguage, Language } from '../i18n/LanguageContext';

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  return (
    <select
      aria-label={language === 'en' ? 'Language' : 'Bahasa'}
      value={language}
      onChange={event => setLanguage(event.target.value as Language)}
      className="min-h-11 max-w-[105px] bg-transparent border border-black/15 px-1 text-base lg:text-xs cursor-pointer"
    >
      <option value="en">English</option>
      <option value="id">Indonesia</option>
    </select>
  );
}
