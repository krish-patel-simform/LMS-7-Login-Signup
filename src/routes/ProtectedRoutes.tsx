import { Navigate, Outlet } from "react-router";
import { getActiveUser } from "@/utils/utils";

export default function ProtectedRoutes() {
  const userId = getActiveUser();

  if (!userId) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
