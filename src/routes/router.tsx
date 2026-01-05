import { createBrowserRouter } from "react-router";
import LandingRoute from "./landing/landing.route";
import MapRoute from "./map/map.route";
import { DashboardLayout } from "../container/dashboard-layout/dashboard-layout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingRoute />,
  },
  {
    path: "",
    element: <DashboardLayout />,
    children: [
      {
        path: "/map",
        element: <MapRoute />,
      },
    ],
  },
], {basename: '/health'});

export default router;
