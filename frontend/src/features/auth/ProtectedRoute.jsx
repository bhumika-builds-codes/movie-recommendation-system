
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const storedUser =
    localStorage.getItem("user") ||
    sessionStorage.getItem("user");

  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  if (!storedUser || !token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
