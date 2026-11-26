
import { createBrowserRouter, Navigate } from 'react-router-dom';
import Login from './pages/Login';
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
      {
        path: 'app/rosario',
        element: (
          <AuthRoute requireApp="rosario">
            <AppLayout />
          </AuthRoute>
        ),
        children: [
          { index: true, element: <Navigate to="invoices" replace /> },
          {
            element: <ProtectedRoutes roles={['user']} />,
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
      },
      {
        path: 'app/freight',
        element: (
          <AuthRoute requireApp="freight">
            <AppLayout />
          </AuthRoute>
        ),
        children: [
          { index: true, element: <Navigate to="invoices" replace /> },
          {
            element: <ProtectedRoutes roles={['user']} />,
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
      },
      {
        path: 'app/latam',
        element: (
          <AuthRoute requireApp="latam">
            <AppLayout />
          </AuthRoute>
        ),
        children: [
          { index: true, element: <Navigate to="invoices" replace /> },
          {
            element: <ProtectedRoutes roles={['user']} />,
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
      },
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