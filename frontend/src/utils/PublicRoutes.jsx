import { Outlet, Navigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import { AuthContext } from "../context/authContext";
const PublicRoutes = () => {
  const { user } = useContext(AuthContext);
  switch (user?.role) {
    case "accountholder":
      return <Navigate to="/accountholder/accountsummary" replace={true} />;
    case "staff":
      return <Navigate to="/staff/accounts" replace={true} />;
    case "admin":
      return <Navigate to="/admin/users" replace={true} />;
    default:
      return <Outlet />;
  }
};

export default PublicRoutes;
