import { Navigate } from "react-router-dom";
import { useAuth, AUTH_STAGE } from "../auth/AuthContext";

// restrict access if not proper credentials
export default function ProtectedRoute({ children }) {
  const { stage } = useAuth();

  if (stage !== AUTH_STAGE.AUTHENTICATED) {
    return <Navigate to="/login" replace />;
  }

  return children;
}