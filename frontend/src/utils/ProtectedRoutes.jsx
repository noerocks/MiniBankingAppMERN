import { Outlet, Navigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/authContext";
import { UserContext } from "../context/userContext";

const ProtectedRoutes = ({ roles }) => {
  const { user } = useContext(AuthContext);
  const { setCurrentUser } = useContext(UserContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCurrentUser = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      const response = await fetch("/api/user/getCurrentUser", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${user.token}`,
          "Content-Type": "application/json",
        },
      });
      const json = await response.json();
      setCurrentUser(json.user);
      setLoading(false);
    };
    loadCurrentUser();
  }, [user, setCurrentUser]);

  if (loading) return;
  if (!user || !roles.includes(user.role)) return <Navigate to="/login" />;
  return <Outlet />;
};

export default ProtectedRoutes;
