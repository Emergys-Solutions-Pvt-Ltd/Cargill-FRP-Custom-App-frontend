import { useEffect } from 'react';
import { storageService } from '../services/storage.service';

// The deadline is kept in localStorage, so every open tab shares it and a reload doesn't reset it
const SESSION_EXPIRY_KEY = 'sessionExpiry';
const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000;
const ACTIVITY_EVENTS = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart'];

/** Starts a fresh 30-minute period; call it when a session starts or ends. */
export const clearSessionExpiry = () => storageService.remove(SESSION_EXPIRY_KEY);

/** While isSignedIn, calls onTimeout once the user has done nothing (mouse, keyboard, scroll, touch) for 30 minutes. */
export const useInactivityTimeout = (isSignedIn, onTimeout) => {
  useEffect(() => {
    if (!isSignedIn) return undefined;

    const extendSession = () => storageService.set(SESSION_EXPIRY_KEY, Date.now() + INACTIVITY_TIMEOUT_MS);

    // Only in a visible tab, so the user sees why they were signed out
    const hasExpired = () => {
      const expiry = storageService.get(SESSION_EXPIRY_KEY);
      return Boolean(expiry) && Date.now() >= expiry && document.visibilityState === 'visible';
    };

    const checkExpiry = () => {
      if (hasExpired()) onTimeout();
    };

    const handleActivity = () => {
      if (hasExpired()) onTimeout();
      else extendSession();
    };

    if (storageService.get(SESSION_EXPIRY_KEY)) checkExpiry();
    else extendSession();

    const expiryCheckInterval = setInterval(checkExpiry, 1000);
    ACTIVITY_EVENTS.forEach((eventName) => window.addEventListener(eventName, handleActivity));
    document.addEventListener('visibilitychange', checkExpiry);

    return () => {
      clearInterval(expiryCheckInterval);
      ACTIVITY_EVENTS.forEach((eventName) => window.removeEventListener(eventName, handleActivity));
      document.removeEventListener('visibilitychange', checkExpiry);
    };
  }, [isSignedIn, onTimeout]);
};
