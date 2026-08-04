import { Navigate } from "react-router-dom";

const PublicRoutes = ({ children }) => {
  const hasToken = !!localStorage.getItem("accessToken");
  return hasToken ? <Navigate to="/" replace /> : children;
};

export default PublicRoutes;
