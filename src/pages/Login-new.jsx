import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LanguageContext } from '../context/LanguageContext';
import Typography from '../components/common/Typography';
import Button from '../components/common/Button';
import Footer from '../components/common/Footer';
import cargillLogo from '../assets/cargill_logo.svg';
import loginBackgroundImage from '../assets/HonyImageLoginPng.png';
import showToast from '../components/common/showToast';
import { storageService } from '../services/storage.service';
import {
  signInWithSso,
  clearSsoSession,
  consumeSsoSignInReturn,
  isSigningOutOfSso,
} from '../services/sso.service';

const Login = () => {
  const { login, getDefaultRoute } = useContext(AuthContext);
  const { t } = useContext(LanguageContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Active Directory sign-in: no username or password is entered on this page
  const handleLogin = async () => {
    setError('');
    setIsLoading(true);
    try {
      // Without a Microsoft session this goes to the Microsoft sign-in page, so stop here
      const isSsoSignedIn = await signInWithSso();
      if (!isSsoSignedIn) return;
      const loggedInUser = await login();
      navigate(getDefaultRoute(loggedInUser), { replace: true });
    } catch (error) {
      console.error('Login failed', error);
      // Denied (or failed): forget the Microsoft session too, so the next Login starts over
      await clearSsoSession();
      setError(typeof error === 'string' ? error : t('loginFailed'));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Signed out by an inactivity timeout or an invalid session: say why. Not while
    // still leaving for the Microsoft sign-out page, which would hide the message.
    const signOutReason = storageService.get('signOutReason');
    if (signOutReason && !isSigningOutOfSso()) {
      storageService.remove('signOutReason');
      showToast(t(signOutReason));
    }

    // Back from the Microsoft sign-in page: carry on with the login without another click
    if (consumeSsoSignInReturn()) handleLogin();
    // Only when the page opens: a language switch (new t) must not show the message or log in again
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="flex min-h-screen flex-col gap-4 bg-background p-4 md:flex-row">
      <section className="relative isolate flex basis-3/5 flex-col justify-end gap-3 overflow-hidden rounded-xl p-12 text-primary-foreground md:basis-210.75">
        <img src={loginBackgroundImage} alt="" aria-hidden="true" className="absolute inset-0 -z-10 size-full object-cover" />
        <Typography variant="displayHeading" className="max-w-md">
          {t('enterpriseServicePortal')}
        </Typography>
        <Typography variant="bodySmall" className="max-w-xl text-primary-foreground/80">
          {t('enterpriseServicePortalDescription')}
        </Typography>
      </section>

      <section className="flex flex-1 flex-col px-8 pb-4 md:px-16 items-center">
        <div className="flex max-w-md flex-1 flex-col justify-center gap-6">
          <img src={cargillLogo} alt={t('cargillLogo')} className="mb-12 w-26" />
          <Typography variant="loginTitle">{t('app_title')}</Typography>
          <Typography variant="loginMessage" className="text-foreground">
            {t('loginAdMessage')}
          </Typography>
          <Button
            text={isLoading ? t('signingIn') : t('login')}
            className="mt-4 w-full"
            onClick={handleLogin}
            disabled={isLoading}
          />
          {error && (
            <Typography variant="bodySmall" className="text-destructive">
              {error}
            </Typography>
          )}
        </div>
        <Footer />
      </section>
    </main>
  );
};

export default Login;
