import { useContext, useEffect } from 'react';
import { useLocation, useMatch, useNavigate } from 'react-router-dom';
import RequestTabsNav from '@/components/common/RequestTabsNav';
import { LanguageContext } from '@/context/LanguageContext';
import { RequestTabsContext } from '@/context/RequestTabsContext';
import { NAV_ITEMS } from '@/constants/navigation';

const LIST_TAB_ID = 'list';

/**
 * Layout tab bar: the current app plus one closable tab per open ticket. The URL decides the app and the active tab.
 * Renders before <Outlet />, so its app-change effect runs before RequestDetails registers a ticket tab.
 */
const RequestTabsBar = () => {
  const { t } = useContext(LanguageContext);
  const { listModule, changeListModule, openTicketIds, closeTicketTab } = useContext(RequestTabsContext);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const activeTicketId = useMatch('/app/:appId/request-details/:ticketId')?.params.ticketId;

  // Same rule as the left menu's active item
  const currentModule = NAV_ITEMS.find((item) => pathname.startsWith(item.path));
  useEffect(() => {
    if (currentModule) changeListModule(currentModule);
  }, [currentModule, changeListModule]);

  const tabs = [
    { id: LIST_TAB_ID, label: t(listModule.labelKey) },
    ...openTicketIds.map((ticketId) => ({ id: ticketId, label: ticketId, closable: true })),
  ];

  const handleTabChange = (tabId) =>
    navigate(tabId === LIST_TAB_ID ? listModule.path : `${listModule.path}/request-details/${tabId}`);

  const handleTabClose = (ticketId) => {
    closeTicketTab(ticketId);
    if (ticketId === activeTicketId) navigate(listModule.path);
  };

  return (
    <RequestTabsNav
      tabs={tabs}
      activeTabId={activeTicketId ?? LIST_TAB_ID}
      onTabChange={handleTabChange}
      onTabClose={handleTabClose}
    />
  );
};

export default RequestTabsBar;
