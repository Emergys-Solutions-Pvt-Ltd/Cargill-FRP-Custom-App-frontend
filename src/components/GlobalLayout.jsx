import { Outlet } from 'react-router-dom';
import Navbar from '@/components/common/Navbar';
import NavigationPanel from '@/components/common/NavigationPanel';
import Footer from '@/components/common/Footer';

/** Shared layout for the signed-in pages: top navbar, then the left navigation panel around the page and footer. */
const GlobalLayout = () => (
  <div className="flex min-h-svh flex-col">
    <Navbar />
    <NavigationPanel>
      <Outlet />
      <Footer />
    </NavigationPanel>
  </div>
);

export default GlobalLayout;
