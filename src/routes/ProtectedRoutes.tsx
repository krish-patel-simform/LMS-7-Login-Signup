import { getActiveUser } from "@/utils/utils";
import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router";

export default function ProtectedRoutes() {
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  const navigate = useNavigate();

  console.log("protected route called");

  useEffect(() => {
    async function checkUserIsLogedin() {
      const id = getActiveUser();

      await new Promise((resolve) => setTimeout(resolve, 3000));

      setUserId(id);
      setLoading(false);
    }
    checkUserIsLogedin();
  }, []);

  if (loading) return <h1>Fetching...</h1>;
  else if (!userId) navigate("/login", { replace: true });

  return <Outlet />;
}
