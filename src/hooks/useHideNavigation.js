import { useContext, useEffect } from 'react';
import { NavigationContext } from '@/context/NavigationContext';

/** Hides the left navigation panel while the calling component is on screen. */
export const useHideNavigation = () => {
  const setIsNavigationHidden = useContext(NavigationContext);

  useEffect(() => {
    setIsNavigationHidden(true);
    return () => setIsNavigationHidden(false);
  }, [setIsNavigationHidden]);
};
