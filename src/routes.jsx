
import { createBrowserRouter, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import ProtectedRoutes from './components/ProtectedRoutes';
import GlobalLayout from './components/GlobalLayout';
import AuthRoute from './components/AuthRoute';
import AppLayout from './components/AppLayout';
import InvoiceList from './pages/app/InvoiceList';
import InvoiceDetails from './pages/app/InvoiceDetails';
import TeamAssignment from './pages/app/TeamAssignment';
import Users from './pages/settings/Users';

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
      ...APPS.map((app) => ({
        path: `app/${app.id}`,
        element: (
          <AuthRoute requireApp={app.id}>
            <AppLayout />
          </AuthRoute>
        ),
        children: [
          { index: true, element: <Navigate to="invoices" replace /> },
          {
            element: <ProtectedRoutes roles={["user"]} />,
            children: [
              { path: 'invoices', element: <InvoiceList /> },
              { path: 'invoices/:invoiceId', element: <InvoiceDetails /> },
            ],
          },
          {
            path: 'team',
            element: (
              <AuthRoute requireAdmin>
                <TeamAssignment />
              </AuthRoute>
            ),
          },
        ],
      })),

      {
        path: 'settings',
        element: <AuthRoute requireAdmin />,
        children: [
          { index: true, element: <Navigate to="users" replace /> },
          { path: 'users', element: <Users /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
]);