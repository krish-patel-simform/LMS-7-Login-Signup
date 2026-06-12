import LoginPage from "@/pages/LoginPage";
import ProfilePage from "@/pages/ProfilePage";
import SignupPage from "@/pages/SignupPage";
import { createBrowserRouter, type RouteObject } from "react-router";
import ProtectedRoutes from "./ProtectedRoutes";

const routes: RouteObject[] = [
  {
    Component: ProtectedRoutes,
    children: [
      {
        index: true,
        path: "/",
        Component: ProfilePage,
      },
    ],
  },
  {
    path: "/signup",
    Component: SignupPage,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
];

export const router = createBrowserRouter(routes);
