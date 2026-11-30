import { useContext } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';
import { APPS } from '../utils/appHelper';

/** Wrapper of one invoice app: passes the app id and name to the current page. */
const AppLayout = () => {
  const { t } = useContext(LanguageContext);
  const location = useLocation();
  // App routes are literal paths generated from APPS (e.g. "app/rso"), so the slug comes from the URL
  const appId = location.pathname.match(/^\/app\/([^/]+)/)?.[1];
  const app = APPS.find((a) => a.id === appId);
  const appName = t(app.nameKey, app.name);

  return <Outlet context={{ appName, appId }} />;
};

export default AppLayout;
