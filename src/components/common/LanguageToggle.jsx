import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { cn } from '@/lib/utils';
import Typography from './Typography';

const LANGUAGES = [
  { code: 'en', labelKey: 'languageCodeEn' },
  { code: 'es', labelKey: 'languageCodeEs' },
];

/** EN / ES pill switch; the active language is filled green. */
const LanguageToggle = ({ className }) => {
  const { language, toggleLanguage, t } = useContext(LanguageContext);

  return (
    <div
      role="group"
      aria-label={t('language')}
      className={cn('flex h-7 items-center rounded-full border border-border bg-card p-0.5', className)}
    >
      {LANGUAGES.map(({ code, labelKey }) => {
        const isActive = language === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={isActive}
            onClick={isActive ? undefined : toggleLanguage}
            className={cn(
              'flex h-full items-center rounded-full px-2.5 outline-none focus-visible:ring-2 focus-visible:ring-ring/25',
              isActive ? 'bg-primary text-primary-foreground' : 'text-disabled hover:text-muted-foreground'
            )}
          >
            <Typography variant="labelField">{t(labelKey)}</Typography>
          </button>
        );
      })}
    </div>
  );
};

export default LanguageToggle;
