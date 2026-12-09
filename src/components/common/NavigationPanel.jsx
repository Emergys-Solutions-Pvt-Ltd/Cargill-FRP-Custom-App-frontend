import { useContext, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import { NavigationContext } from '@/context/NavigationContext';
import { AuthContext } from '@/context/AuthContext';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  useSidebar,
} from '@/components/ui/sidebar';
import { LeftPanelCloseIcon, LeftPanelOpenIcon } from '@/components/icons';
import { NAV_ITEMS } from '@/constants/navigation';
import Tooltip from './Tooltip';
import Typography from './Typography';

// Shared look of the collapse button and the menu items, in both expanded and collapsed (63px) states
const itemClassName =
  'h-auto gap-3 px-3 py-2.5 hover:bg-secondary [&_svg]:size-5 group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:justify-center';

/** Shows a tooltip with `label` only while the panel is collapsed to icons. */
const CollapsedTooltip = ({ label, isCollapsed, children }) =>
  isCollapsed ? <Tooltip content={label}>{children}</Tooltip> : children;

const NavigationSidebar = () => {
  const { t } = useContext(LanguageContext);
  const { isAdmin } = useContext(AuthContext);
  const { pathname } = useLocation();
  const { state, toggleSidebar } = useSidebar();
  const isCollapsed = state === 'collapsed';
  const collapseLabel = isCollapsed ? t('expandMenu') : t('collapseMenu');
  const CollapseIcon = isCollapsed ? LeftPanelOpenIcon : LeftPanelCloseIcon;

  return (
    <Sidebar collapsible="icon" className="top-(--header-height) h-[calc(100svh-var(--header-height))]">
      <SidebarHeader className="p-4 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-0">
        <CollapsedTooltip label={collapseLabel} isCollapsed={isCollapsed}>
          <SidebarMenuButton
            onClick={toggleSidebar}
            aria-label={collapseLabel}
            className={`${itemClassName} border border-border text-muted-foreground group-data-[collapsible=icon]:bg-secondary`}
          >
            <CollapseIcon />
            {!isCollapsed && (
              <Typography as="div" variant="supporting">
                {t('collapseMenu')}
              </Typography>
            )}
          </SidebarMenuButton>
        </CollapsedTooltip>
        <SidebarSeparator className="mx-0 mt-2 hidden data-horizontal:w-10 group-data-[collapsible=icon]:block" />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="px-4 py-0 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-0">
          <SidebarGroupLabel className="px-0 text-muted-foreground uppercase">
            <Typography as="span" variant="bodySmall">
              {t('frpMenuApps')}
            </Typography>
          </SidebarGroupLabel>
          <SidebarMenu className="gap-1 group-data-[collapsible=icon]:items-center">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname.startsWith(item.path);
              const isDisabled = isAdmin() ? item.isUserOnly : item.isAdminOnly;
              const label = t(item.labelKey);
              const Icon = item.icon;
              const content = (
                <>
                  <Icon className={isActive ? 'text-primary' : isDisabled ? 'text-disabled' : 'text-muted-foreground'} />
                  {!isCollapsed && (
                    <Typography as="div" variant="labelNavigation">
                      {label}
                    </Typography>
                  )}
                </>
              );
              return (
                <SidebarMenuItem key={item.id}>
                  <CollapsedTooltip label={label} isCollapsed={isCollapsed}>
                    {isDisabled ? (
                      // No access: shown grey and not clickable
                      <SidebarMenuButton
                        disabled
                        className={`${itemClassName} text-disabled disabled:opacity-100`}
                      >
                        {content}
                      </SidebarMenuButton>
                    ) : (
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        className={`${itemClassName} data-active:bg-accent data-active:text-primary data-active:hover:bg-accent`}
                      >
                        <NavLink to={item.path}>{content}</NavLink>
                      </SidebarMenuButton>
                    )}
                  </CollapsedTooltip>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};

/**
 * Left navigation panel (expanded 250px / collapsed 63px) wrapped around the page content.
 * Items come from NAV_ITEMS; it always starts expanded (the collapsed state is not saved).
 * A page can hide it with useHideNavigation (e.g. the "Page not found" screen).
 * Optional `topBar` is drawn edge to edge above the content and stays at the top while the content scrolls.
 */
const NavigationPanel = ({ topBar, children }) => {
  const [isHidden, setIsHidden] = useState(false);

  return (
    <NavigationContext.Provider value={setIsHidden}>
      <SidebarProvider className="h-[calc(100%-56px)]">
        {!isHidden && <NavigationSidebar />}
        <SidebarInset className="min-w-0  h-full ">
          {topBar}
          <div className="flex h-[calc(100%-42px)]  flex-col px-7 pt-6 pb-1">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </NavigationContext.Provider>
  );
};

export default NavigationPanel;
