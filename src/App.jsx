import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';

// Layouts & Guards
import GlobalLayout from './components/GlobalLayout';
import AuthRoute from './components/AuthRoute';
import AppLayout from './components/AppLayout';

// Pages
import Login from './pages/Login';
import InvoiceList from './pages/app/InvoiceList';
import InvoiceDetails from './pages/app/InvoiceDetails';
import TeamAssignment from './pages/app/TeamAssignment';
import Users from './pages/settings/Users';
import { APPS } from './utils/appHelper';

const SmartRedirect = () => {
  const { user, getDefaultRoute } = React.useContext(AuthContext);
  return <Navigate to={getDefaultRoute(user)} replace />;
};

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />

            {/* Protected Routes */}
            <Route
              path="/"
              element={
                <AuthRoute>
                  <GlobalLayout />
                </AuthRoute>
              }
            >
              <Route index element={<SmartRedirect />} />

              {/*
                Rosario GO Freight Processing, Freight Processing, LATAM Freight Processing - same pages each:
                  invoices             Invoice list with pagination, filter and search (read only)
                  invoices/:invoiceId  Invoice details with PDF preview (read only)
                  team                 Team assignment: add & remove users (admin, access control)
              */}
              {APPS.map((app) => (
                <Route key={app.id} path={`app/${app.id}`} element={<AuthRoute requireApp={app.id}><AppLayout /></AuthRoute>}>
                  <Route index element={<Navigate to="invoices" replace />} />
                  <Route path="invoices" element={<InvoiceList />} />
                  <Route path="invoices/:invoiceId" element={<InvoiceDetails />} />
                  <Route path="team" element={<AuthRoute requireAdmin={true}><TeamAssignment /></AuthRoute>} />
                </Route>
              ))}

              {/* Admin (admin role required): Users (access control) */}
              <Route path="settings" element={<AuthRoute requireAdmin={true} />}>
                <Route index element={<Navigate to="users" replace />} />
                <Route path="users" element={<Users />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
