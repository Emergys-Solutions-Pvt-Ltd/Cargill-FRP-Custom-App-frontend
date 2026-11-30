import { LanguageIcon, LocalShippingIcon, LocationOnIcon, SettingsIcon } from '@/components/icons';

// Left navigation panel items, in menu order. `path` is the section root; the item is active on any page under it.
// Items the signed-in user can't open are shown disabled (grey, not clickable):
//   `isAdminOnly` - only admins (sysadmin) can open it;  `isUserOnly` - only app users (not admins) can open it.
export const NAV_ITEMS = [
  { id: 'rso', labelKey: 'rsoFull', path: '/app/rso', icon: LocationOnIcon, isUserOnly: true },
  { id: 'fp', labelKey: 'fpFull', path: '/app/fp', icon: LocalShippingIcon, isUserOnly: true },
  { id: 'lfp', labelKey: 'lfpFull', path: '/app/lfp', icon: LanguageIcon, isUserOnly: true },
  { id: 'admin', labelKey: 'settings', path: '/settings', icon: SettingsIcon, isAdminOnly: true },
];
