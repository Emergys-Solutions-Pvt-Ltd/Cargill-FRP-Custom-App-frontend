import React, { useContext } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { LogOut, Globe } from 'lucide-react';
import cargillLogo from '../assets/cargill_logo.svg';
import { AuthContext } from '../context/AuthContext';
import { LanguageContext } from '../context/LanguageContext';
import NavigationPanel from './common/NavigationPanel';

const getInitials = (name = '') =>
  name
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('') || '?';

const GlobalLayout = () => {
  const { user, logout, isAdmin } = useContext(AuthContext);
  const { language, toggleLanguage, t } = useContext(LanguageContext);
  const navigate = useNavigate();

  const roleLabel = isAdmin() ? 'Admin' : 'User';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-shell">
      {/* Top header: brand on the left, signed-in user on the right */}
      <header className="top-header">
        <div className="top-header-brand">
          <img src={cargillLogo} alt="Cargill" />
         
         
        </div>

        <div className="top-header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleLanguage}
            title="Switch Language (English / Español)"
          >
            <Globe size={15} />
            {language === 'en' ? 'ES' : 'EN'}
          </button>
          <button type="button" className="icon-btn" onClick={handleLogout} title={t('logout')}>
            <LogOut size={15} />
          </button>

          <div className="user-chip">
            <span className="avatar">{getInitials(user?.name)}</span>
            <div>
              <div className="user-chip-name">{user?.name}</div>
              <div className="user-chip-role">{roleLabel}</div>
            </div>
          </div>
        </div>
      </header>

      <NavigationPanel>
        <Outlet />
      </NavigationPanel>
    </div>
  );
};

export default GlobalLayout;
