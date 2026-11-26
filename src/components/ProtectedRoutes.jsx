import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../../src/context/AuthContext";

/** Guards nested routes: signed-out users go to /login, users without one of `roles` go to /unauthorized. */
const ProtectedRoutes = ({ roles }) => {
  const { user, role } = useContext(AuthContext);

  if (!user) return <Navigate to="/login" replace />;
  if (!roles.includes(role)) return <Navigate to="/unauthorized" replace />;

  return <Outlet />;
};

export default ProtectedRoutes;
