
import {createBrowserRouter } from "react-router-dom"

import OutletStructure from "../block/OutletStructure"
import HomeScreen from "../pages/HomeScreen"
import RevenueScreen from "../pages/RevenueScreen"
import AnalyticsScreen from "../pages/AnalyticsScreen"
import CRMScreen from "../pages/CRMScreen"


export const mainRouter = createBrowserRouter([
  {
    path: "/",
    element: <OutletStructure />,
    children: [
      {
        index: true,
        path: "/",
        element: <HomeScreen />,
      },
      {
        index: true,
        path: "/revenue",
        element: <RevenueScreen />,
      },
      {
        index: true,
        path: "/analytics",
        element: <AnalyticsScreen />,
      },
      {
        index: true,
        path: "/crm",
        element: <CRMScreen />,
      },
    ],
  },
 
]);