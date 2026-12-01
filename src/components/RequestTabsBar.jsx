import { useContext, useEffect } from 'react';
import { useLocation, useMatch, useNavigate } from 'react-router-dom';
import RequestTabsNav from '@/components/common/RequestTabsNav';
import { LanguageContext } from '@/context/LanguageContext';
import { RequestTabsContext } from '@/context/RequestTabsContext';
import { NAV_ITEMS } from '@/constants/navigation';

const LIST_TAB_ID = 'list';
const ticketPath = (ticketId) => `/request-details/${ticketId}`;

/** Layout tab bar: the current list module plus one closable tab per open ticket. The URL decides the active tab. */
const RequestTabsBar = () => {
  const { t } = useContext(LanguageContext);
  const { listModule, setListModule, openTicketIds, closeTicketTab } = useContext(RequestTabsContext);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const activeTicketId = useMatch('/request-details/:ticketId')?.params.ticketId;

  // Same rule as the left menu's active item
  const currentModule = NAV_ITEMS.find((item) => pathname.startsWith(item.path));
  useEffect(() => {
    if (currentModule) setListModule(currentModule);
  }, [currentModule, setListModule]);

  const tabs = [
    { id: LIST_TAB_ID, label: t(listModule.labelKey) },
    ...openTicketIds.map((ticketId) => ({ id: ticketId, label: ticketId, closable: true })),
  ];

  const handleTabChange = (tabId) => navigate(tabId === LIST_TAB_ID ? listModule.path : ticketPath(tabId));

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
