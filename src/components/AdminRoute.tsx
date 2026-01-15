// import { Navigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { ROUTES, ROLES } from "../utills/constant";

// export default function AdminRoute({
//   children,
// }: {
//   children: JSX.Element;
// }) {
//   const { user } = useAuth();

//   if (!user || user.role !== ROLES.ADMIN) {
//     return <Navigate to={ROUTES.DASHBOARD} replace />;
//   }

//   return children;
// }
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminRoute = ({ children }: { children: JSX.Element }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (!user) return <Navigate to="/login" replace />;

  if (user.role !== "ADMIN")
    return <Navigate to="/dashboard" replace />;

  return children;
};

export default AdminRoute;
