import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

/** Sends "/" to the signed-in user's landing page (admins: Users, others: their first app). */
const DefaultRedirect = () => {
  const { getDefaultRoute } = useContext(AuthContext);
  return <Navigate to={getDefaultRoute()} replace />;
};

export default DefaultRedirect;
