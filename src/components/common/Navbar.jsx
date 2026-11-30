import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import { AuthContext } from '@/context/AuthContext';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { LogoutIcon } from '@/components/icons';
import cargillLogo from '@/assets/cargill_logo.svg';
import Typography from './Typography';
import LanguageToggle from './LanguageToggle';
import Divider from './Divider';
import Avatar from './Avatar';

/**
 * Top bar: Cargill logo on the left; language switch and the signed-in user's profile
 * (avatar, name, role) on the right. The profile opens a Logout menu.
 * Its height is --header-height (index.css), which the left navigation panel also uses.
 */
const Navbar = () => {
  const { t } = useContext(LanguageContext);
  const { user, logout, isAdmin } = useContext(AuthContext);
  const navigate = useNavigate();
  const name = user?.userName || user?.email || '';
  const role = t(isAdmin() ? 'roleAdmin' : 'roleUser');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-20 flex h-(--header-height) w-full items-center justify-between border-b border-border bg-card px-4 py-5">
      <img src={cargillLogo} alt={t('cargillLogo')} className="h-8 w-auto" />

      <div className="flex items-center gap-4">
        <LanguageToggle />
        <Divider orientation="vertical" className="h-8" />
        <Popover>
          <PopoverTrigger asChild>
            <button
              type="button"
              className="flex h-8 items-center gap-2.5 rounded-[4px] text-left whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-ring/25"
            >
              <Avatar name={name} isAdmin={isAdmin()} />
              <span className="flex flex-col gap-1">
                <Typography variant="userName" className="text-heading">
                  {name}
                </Typography>
                <Typography variant="userRole" className="text-muted-foreground">
                  {role}
                </Typography>
              </span>
            </button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            className="w-[160px] overflow-hidden rounded-[8px] border-0 p-0 shadow-[0_0_12px_0] shadow-foreground/15"
          >
            <button
              type="button"
              onClick={handleLogout}
              className="flex h-9 w-full items-center gap-2.5 px-4 text-foreground outline-none hover:bg-secondary focus-visible:bg-secondary [&_svg]:size-5"
            >
              <LogoutIcon />
              <Typography variant="labelControl">{t('logout')}</Typography>
            </button>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
};

export default Navbar;
