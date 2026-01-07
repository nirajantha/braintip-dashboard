// src/routes/router.tsx
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";

import PageNotFound from "../components/page-not-found/PageNotFound";
import AppLayout from "../layout/AppLayout";
import Dashboard from "../components/dashboard/Dashboard";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<Dashboard />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<PageNotFound />} />
    </>
  )
);
