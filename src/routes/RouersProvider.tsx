import { RouterProvider } from "react-router";
import { router } from "./routeConfig";

export default function RouersProvider() {
  return <RouterProvider router={router} />;
}
