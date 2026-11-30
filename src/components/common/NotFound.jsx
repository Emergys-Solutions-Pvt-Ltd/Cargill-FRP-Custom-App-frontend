import { useContext, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { MailIcon, RefreshIcon } from '@/components/icons';
import { useHideNavigation } from '@/hooks/useHideNavigation';
import Typography from './Typography';
import Button from './Button';

// TODO: placeholder until the real support address / URL is available
const SUPPORT_URL = 'https://www.google.com';
const ERROR_CODE_DIGITS = ['4', '0', '4'];

/**
 * "Page not found" (404) screen: unknown URLs and records that don't exist. Try Again reloads the page.
 * The left navigation panel is hidden while it is shown.
 */
const NotFound = () => {
  const { t } = useContext(LanguageContext);
  const [isRetrying, setIsRetrying] = useState(false);
  useHideNavigation();

  // Show "Trying again..." for one frame before the page reloads
  const tryAgain = () => {
    setIsRetrying(true);
    requestAnimationFrame(() => setTimeout(() => window.location.reload()));
  };

  const contactSupport = () => window.open(SUPPORT_URL, '_blank', 'noopener,noreferrer');

  return (
    <div className="flex flex-col items-center gap-8 py-16 text-center">
      <Typography variant="errorTitle" as="h1" className="text-foreground">
        {t('pageNotFound')}
      </Typography>
      {/* Each digit is drawn separately so its card-colored outline covers the digit before it, as in the design */}
      <Typography
        variant="errorCode"
        as="p"
        aria-hidden="true"
        className="text-heading [paint-order:stroke_fill] [-webkit-text-stroke:6px_var(--card)]"
      >
        {ERROR_CODE_DIGITS.map((digit, index) => (
          <span key={index}>{digit}</span>
        ))}
      </Typography>
      <Typography className="max-w-lg text-muted-foreground">{t('pageNotFoundMessage')}</Typography>
      <div className="flex gap-3">
        <Button
          text={t('contactSupport')}
          icon={<MailIcon />}
          variant="outline"
          color="success"
          onClick={contactSupport}
        />
        <Button
          text={isRetrying ? t('tryingAgain') : t('tryAgain')}
          icon={<RefreshIcon />}
          onClick={tryAgain}
          disabled={isRetrying}
        />
      </div>
    </div>
  );
};

export default NotFound;
