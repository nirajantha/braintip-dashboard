import { lazy } from "react";

export const Dashboard = lazy(
  () => import("../components/dashboard/Dashboard")
);
export const Products = lazy(() => import("../components/products/Product"));
