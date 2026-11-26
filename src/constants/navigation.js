import { LanguageIcon, LocalShippingIcon, LocationOnIcon, SettingsIcon } from '@/components/icons';

// Left navigation panel items, in menu order. `path` is the section root; the item is active on any page under it.
export const NAV_ITEMS = [
  { id: 'GP', labelKey: 'GPFull', path: '/app/GP', icon: LocationOnIcon },
  { id: 'sjo', labelKey: 'sjoFull', path: '/app/sjo', icon: LocalShippingIcon },
  { id: 'rospbu', labelKey: 'rospbuFull', path: '/app/rospbu', icon: LanguageIcon },
  { id: 'admin', labelKey: 'settings', path: '/settings', icon: SettingsIcon },
];
