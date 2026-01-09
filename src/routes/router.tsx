import { Suspense } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Navigate,
  Route,
} from "react-router-dom";

import PageNotFound from "../components/page-not-found/PageNotFound";
import AppLayout from "../layout/AppLayout";
import { Dashboard, Products } from "./lazy";
// import { Dashboard } from "./Lazy";

const Loader = () => (
  <div className="flex h-screen items-center justify-center">
    <p className="text-lg font-semibold">Loading...</p>
  </div>
);

export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route
          path="/dashboard"
          element={
            <Suspense fallback={<Loader />}>
              <Dashboard />
            </Suspense>
          }
        />

        <Route
          path="/products"
          element={
            <Suspense fallback={<Loader />}>
              <Products />
            </Suspense>
          }
        />
      </Route>

      <Route path="*" element={<PageNotFound />} />
    </>
  )
);
