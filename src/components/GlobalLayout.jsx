import React, { useContext, useEffect, useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Settings,
  LogOut,
  MapPin,
  Truck,
  FileText,
  Globe,
  ChevronDown,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import cargillLogo from '../assets/cargill_logo.svg';
import { AuthContext } from '../context/AuthContext';
import { LanguageContext } from '../context/LanguageContext';
import { APPS } from '../utils/appHelper';

const APP_ICONS = { GP: MapPin, sjo: Truck, rospbu: Globe };

const COLLAPSED_KEY = 'sidebarCollapsed';

const readCollapsed = () => {
  try {
    return localStorage.getItem(COLLAPSED_KEY) === '1';
  } catch {
    return false;
  }
};

const getInitials = (name = '') =>
  name
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('') || '?';

/** One collapsible menu section ("Admin" > Users). */
const NavSection = ({ icon: Icon, label, basePath, active, children }) => {
  const [open, setOpen] = useState(active);

  // Opening a page inside the section (e.g. from a link) expands it
  useEffect(() => {
    if (active) setOpen(true);
  }, [active]);

  return (
    <div className="nav-section">
      <button
        type="button"
        className={`nav-section-header ${active ? 'active-parent' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        data-base-path={basePath}
      >
        <span className="nav-section-left">
          <Icon size={17} />
          {label}
        </span>
        {open ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
      </button>
      {open && <div className="nav-submenu">{children}</div>}
    </div>
  );
};

const SubItem = ({ to, label, end = false, forceActive = false }) => (
  <NavLink to={to} end={end} className={({ isActive }) => `nav-subitem ${isActive || forceActive ? 'active' : ''}`}>
    <span className="nav-subitem-bullet" />
    {label}
  </NavLink>
);

const GlobalLayout = () => {
  const { user, logout, isAdmin, hasAppAccess } = useContext(AuthContext);
  const { language, toggleLanguage, t } = useContext(LanguageContext);
  const navigate = useNavigate();
  const location = useLocation();

  // Collapse Menu shrinks the sidebar to an icon rail; remembered per browser
  const [collapsed, setCollapsed] = useState(readCollapsed);
  const toggleCollapsed = () =>
    setCollapsed((c) => {
      try {
        localStorage.setItem(COLLAPSED_KEY, c ? '0' : '1');
      } catch {
        // storage unavailable: keep the in-memory state only
      }
      return !c;
    });

  const canAccessAdmin = isAdmin();
  const visibleApps = APPS.filter((app) => hasAppAccess(app.id));
  const roleLabel = canAccessAdmin ? 'Admin' : 'User';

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
          <span className="top-header-divider" />
          {t('app_title', 'Freight Processing')}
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

      <div className="app-container">
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
          <button
            type="button"
            className="sidebar-collapse-btn"
            onClick={toggleCollapsed}
            aria-expanded={!collapsed}
            title={collapsed ? t('expandMenu', 'Expand Menu') : t('collapseMenu', 'Collapse Menu')}
          >
            {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
            {!collapsed && <span>{t('collapseMenu', 'Collapse Menu')}</span>}
          </button>

          <nav className="sidebar-nav">
            {!collapsed && (
              <div className="sidebar-section-label">
                <span>{t('menu', 'Menu Apps')}</span>
              </div>
            )}

            {/* One entry per app; its pages (Invoices / Team Assignment) are tabs inside the app */}
            {visibleApps.map((app) => {
              const basePath = `/app/${app.id}`;
              const inApp = location.pathname.startsWith(`${basePath}/`) || location.pathname === basePath;
              const Icon = APP_ICONS[app.id] ?? FileText;
              const label = t(app.nameKey, app.name);
              return (
                <NavLink
                  key={app.id}
                  to={`${basePath}/invoices`}
                  className={`nav-item ${inApp ? 'active' : ''}`}
                  title={collapsed ? label : undefined}
                >
                  <Icon size={17} />
                  {!collapsed && <span>{label}</span>}
                </NavLink>
              );
            })}

            {/* Collapsed rail: Admin is a single icon that opens its first page */}
            {canAccessAdmin && collapsed && (
              <NavLink
                to="/settings/users"
                className={`nav-item ${location.pathname.startsWith('/settings') ? 'active' : ''}`}
                title={t('settings', 'Admin')}
              >
                <Settings size={17} />
              </NavLink>
            )}

            {canAccessAdmin && !collapsed && (
              <NavSection
                icon={Settings}
                label={t('settings', 'Admin')}
                basePath="/settings"
                active={location.pathname.startsWith('/settings')}
              >
                <SubItem to="/settings/users" label={t('usersMenu', 'Users')} />
              </NavSection>
            )}
          </nav>

          {!collapsed && (
            <div className="sidebar-footer">
              {canAccessAdmin ? 'UAM (Full Admin)' : visibleApps.map((a) => a.id.toUpperCase()).join(', ')}
            </div>
          )}
        </aside>

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default GlobalLayout;
