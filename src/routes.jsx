import { createBrowserRouter, Navigate } from 'react-router-dom';
// import Login from './pages/Login';
import Login from './pages/Login-new';
import GlobalLayout from './components/GlobalLayout';
import AuthRoute from './components/AuthRoute';
import AppLayout from './components/AppLayout';
import DefaultRedirect from './components/DefaultRedirect';
import InvoiceList from './pages/app/InvoiceList';
import InvoiceDetails from './pages/app/InvoiceDetails';
import Admin from './pages/settings/Admin';
import NotFound from './components/common/NotFound';
import { APPS } from './utils/appHelper';

// One route per app in APPS (the same list the sidebar links are built from), e.g. /app/fp/invoices
const appRoutes = APPS.map((app) => ({
  path: `app/${app.id}`,
  element: (
    <AuthRoute requireApp={app.id}>
      <AppLayout />
    </AuthRoute>
  ),
  children: [
    { index: true, element: <Navigate to="invoices" replace /> },
    { path: 'invoices', element: <InvoiceList /> },
    { path: 'invoices/:invoiceId', element: <InvoiceDetails /> },
  ],
}));

export const routes = createBrowserRouter([
  { path: '/login', element: <Login /> },
  {
    path: '/',
    element: (
      <AuthRoute>
        <GlobalLayout />
      </AuthRoute>
    ),
    children: [
      { index: true, element: <DefaultRedirect /> },
      ...appRoutes,
      {
        path: 'settings',
        element: <AuthRoute requireAdmin />,
        children: [
          { index: true, element: <Navigate to="users" replace /> },
          { path: 'users', element: <Admin /> },
        ],
      },
      // Any other address: "Page not found" inside the app layout (signed-out users go to login first)
      { path: '*', element: <NotFound /> },
    ],
  },
]);
