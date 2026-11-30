import { createContext } from 'react';

/** Lets a page hide the left navigation panel; the value is a setter `(isHidden) => void` (see useHideNavigation). */
export const NavigationContext = createContext(() => {});
