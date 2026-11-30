import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import Typography from './Typography';
import Divider from './Divider';

// TODO: placeholder until the real Privacy Policy URL is available
const PRIVACY_POLICY_URL = 'https://www.google.com';

/** Page footer: copyright line and the Privacy Policy link (opens in a new tab). */
const Footer = () => {
  const { t } = useContext(LanguageContext);

  return (
    <footer className="mt-auto flex items-center justify-center gap-3 pt-8">
      <Typography variant="bodySmall" className="text-foreground">
        {t('footerCopyright')}
      </Typography>
      <Divider orientation="vertical" className="h-3" />
      <a href={PRIVACY_POLICY_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
        <Typography variant="labelField">{t('privacyPolicy')}</Typography>
      </a>
    </footer>
  );
};

export default Footer;
