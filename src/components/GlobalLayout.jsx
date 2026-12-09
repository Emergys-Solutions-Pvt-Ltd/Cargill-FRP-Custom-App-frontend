import { Outlet } from 'react-router-dom';
import Navbar from '@/components/common/Navbar';
import NavigationPanel from '@/components/common/NavigationPanel';
import Footer from '@/components/common/Footer';
import RequestTabsBar from '@/components/RequestTabsBar';
import { RequestTabsProvider } from '@/context/RequestTabsContext';

/**
 * Shared layout for the signed-in pages: top navbar, then the left navigation panel around the request tabs bar,
 * the page and the footer.
 */
const GlobalLayout = () => (
  <RequestTabsProvider>
    <div className="flex h-full w-full flex-col">
      <Navbar />
      <NavigationPanel topBar={<RequestTabsBar />}>
        <Outlet />
        <Footer />
      </NavigationPanel>
    </div>
  </RequestTabsProvider>
);

export default GlobalLayout;
