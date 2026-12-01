import { Outlet } from 'react-router-dom';
import Navbar from '@/components/common/Navbar';
import NavigationPanel from '@/components/common/NavigationPanel';
import RequestTabsBar from '@/components/RequestTabsBar';
import { RequestTabsProvider } from '@/context/RequestTabsContext';

/** Shared layout for the signed-in pages: top navbar, then the left navigation panel and tab bar around the matched child route. */
const GlobalLayout = () => (
  <div className="flex min-h-svh flex-col">
    <Navbar />
    <RequestTabsProvider>
      <NavigationPanel topBar={<RequestTabsBar />}>
        <Outlet />
      </NavigationPanel>
    </RequestTabsProvider>
  </div>
);

export default GlobalLayout;
