import { createContext, useCallback, useState } from 'react';

export const RequestTabsContext = createContext();

/**
 * Invoice tabs shown above an app's pages: one `{ id, label }` per opened invoice (id = record id in the URL,
 * label = invoice number). Kept in context so the tabs survive page navigation; moving to another app clears them.
 */
export const RequestTabsProvider = ({ children }) => {
  const [tabsAppId, setTabsAppId] = useState(null);
  const [openTickets, setOpenTickets] = useState([]);

  const changeApp = useCallback(
    (appId) => {
      if (appId === tabsAppId) return;
      setTabsAppId(appId);
      setOpenTickets([]);
    },
    [tabsAppId],
  );

  const openTicketTab = useCallback((ticket) => {
    setOpenTickets((tickets) => (tickets.some(({ id }) => id === ticket.id) ? tickets : [...tickets, ticket]));
  }, []);

  const closeTicketTab = useCallback((ticketId) => {
    setOpenTickets((tickets) => tickets.filter(({ id }) => id !== ticketId));
  }, []);

  return (
    <RequestTabsContext.Provider value={{ changeApp, openTickets, openTicketTab, closeTicketTab }}>
      {children}
    </RequestTabsContext.Provider>
  );
};
