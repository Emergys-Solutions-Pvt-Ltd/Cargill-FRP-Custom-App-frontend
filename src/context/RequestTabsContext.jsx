import { createContext, useCallback, useState } from 'react';
import { NAV_ITEMS } from '@/constants/navigation';

export const RequestTabsContext = createContext();

/** Keeps which tabs exist in the layout tab bar: the list module (first tab) and the open ticket IDs. */
export const RequestTabsProvider = ({ children }) => {
  const [listModule, setListModule] = useState(NAV_ITEMS[0]);
  const [openTicketIds, setOpenTicketIds] = useState([]);

  const openTicketTab = useCallback((ticketId) => {
    setOpenTicketIds((ids) => (ids.includes(ticketId) ? ids : [...ids, ticketId]));
  }, []);

  const closeTicketTab = useCallback((ticketId) => {
    setOpenTicketIds((ids) => ids.filter((id) => id !== ticketId));
  }, []);

  return (
    <RequestTabsContext.Provider
      value={{ listModule, setListModule, openTicketIds, openTicketTab, closeTicketTab }}
    >
      {children}
    </RequestTabsContext.Provider>
  );
};
