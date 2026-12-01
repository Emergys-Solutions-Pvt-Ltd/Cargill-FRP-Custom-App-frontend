import { createBrowserRouter, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import GlobalLayout from './components/GlobalLayout';
import AuthRoute from './components/AuthRoute';
import AppLayout from './components/AppLayout';
import DefaultRedirect from './components/DefaultRedirect';
import InvoiceList from './pages/app/InvoiceList';
import InvoiceDetails from './pages/app/InvoiceDetails';
import TeamAssignment from './pages/app/TeamAssignment';
import Users from './pages/settings/Users';
import RequestDetails from './pages/user/RequestDetails';
import { APPS } from './utils/appHelper';

// One route per app in APPS (the same list the sidebar links are built from), e.g. /app/sjo/invoices
const appRoutes = APPS.map(app => ({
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
    {
      path: 'team',
      element: (
        <AuthRoute requireAdmin>
          <TeamAssignment />
        </AuthRoute>
      )
    }
  ]
}));

export const routes = createBrowserRouter([
  { path: '/login', element: <Login /> },
  { path: 'request-details/:ticketId?', element: <RequestDetails /> },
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
      { path: 'request-details/:ticketId?', element: <RequestDetails /> },
      {
        path: 'settings',
        element: <AuthRoute requireAdmin />,
        children: [
          { index: true, element: <Navigate to="users" replace /> },
          { path: 'users', element: <Users /> }
        ]
      }
    ]
  },
  { path: '*', element: <Navigate to="/" replace /> }
]);
