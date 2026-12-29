
import { Navigate } from "react-router-dom";
import { useApplications } from "../context/ApplicationContext";

export default function ProtectedRoute({ children }) {
  const { user } = useApplications();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
