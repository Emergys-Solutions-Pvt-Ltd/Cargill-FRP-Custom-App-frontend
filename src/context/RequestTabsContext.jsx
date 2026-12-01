import { createContext, useCallback, useState } from 'react';
import { NAV_ITEMS } from '@/constants/navigation';

export const RequestTabsContext = createContext();

/** Keeps which tabs exist in the layout tab bar: the current app (first tab) and its open ticket IDs. */
export const RequestTabsProvider = ({ children }) => {
  const [listModule, setListModule] = useState(NAV_ITEMS[0]);
  const [openTicketIds, setOpenTicketIds] = useState([]);

  // Switching to a different app drops the previous app's ticket tabs
  const changeListModule = useCallback(
    (module) => {
      if (module.id === listModule.id) return;
      setListModule(module);
      setOpenTicketIds([]);
    },
    [listModule.id]
  );

  const openTicketTab = useCallback((ticketId) => {
    setOpenTicketIds((ids) => (ids.includes(ticketId) ? ids : [...ids, ticketId]));
  }, []);

  const closeTicketTab = useCallback((ticketId) => {
    setOpenTicketIds((ids) => ids.filter((id) => id !== ticketId));
  }, []);

  return (
    <RequestTabsContext.Provider
      value={{ listModule, changeListModule, openTicketIds, openTicketTab, closeTicketTab }}
    >
      {children}
    </RequestTabsContext.Provider>
  );
};
