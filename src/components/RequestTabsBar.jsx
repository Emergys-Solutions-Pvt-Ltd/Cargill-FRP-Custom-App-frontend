import { useContext, useEffect } from 'react';
import { useMatch, useNavigate } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import { RequestTabsContext } from '@/context/RequestTabsContext';
import { APPS } from '@/utils/appHelper';
import RequestTabsNav from '@/components/common/RequestTabsNav';

const ALL_REQUESTS_TAB_ID = 'allRequests';

/**
 * Tab bar of the invoice apps: "All Requests" (the app's invoice list) plus the opened invoices.
 * The active tab follows the route. Shown only inside an app (/app/:appId/...).
 */
const RequestTabsBar = () => {
  const { t } = useContext(LanguageContext);
  const { changeApp, openTickets, closeTicketTab } = useContext(RequestTabsContext);
  const navigate = useNavigate();
  const matchedAppId = useMatch('/app/:appId/*')?.params.appId;
  const appId = APPS.some((app) => app.id === matchedAppId) ? matchedAppId : null;
  const activeTicketId = useMatch('/app/:appId/invoices/:invoiceId')?.params.invoiceId;

  useEffect(() => {
    if (appId) changeApp(appId);
  }, [appId, changeApp]);

  if (!appId) return null;

  const listPath = `/app/${appId}/invoices`;
  const tabs = [
    { id: ALL_REQUESTS_TAB_ID, label: t('allRequests') },
    ...openTickets.map((ticket) => ({ ...ticket, closable: true })),
  ];

  const handleTabChange = (tabId) => navigate(tabId === ALL_REQUESTS_TAB_ID ? listPath : `${listPath}/${tabId}`);

  const handleTabClose = (ticketId) => {
    closeTicketTab(ticketId);
    if (ticketId === activeTicketId) navigate(listPath);
  };

  return (
    <RequestTabsNav
      tabs={tabs}
      activeTabId={activeTicketId ?? ALL_REQUESTS_TAB_ID}
      onTabChange={handleTabChange}
      onTabClose={handleTabClose}
      className="sticky top-0 z-10"
    />
  );
};

export default RequestTabsBar;
