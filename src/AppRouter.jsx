import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Portfolio from "./App";
import { SignalSweepProvider } from "./motion/SignalSweep";

// The Catalog is a separate chunk: its styles and data load only under /work.
const CatalogShell = lazy(() => import("./catalog/CatalogShell"));
const CatalogIndex = lazy(() =>
  import("./catalog/pages/IndexPage").then((mod) => ({ default: mod.IndexPage }))
);
const WorkPage = lazy(() =>
  import("./catalog/pages/WorkPage").then((mod) => ({ default: mod.WorkPage }))
);

export default function AppRouter() {
  return (
    <BrowserRouter>
      <SignalSweepProvider>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route
          path="/work"
          element={
            <Suspense fallback={null}>
              <CatalogShell />
            </Suspense>
          }
        >
          <Route
            index
            element={
              <Suspense fallback={null}>
                <CatalogIndex />
              </Suspense>
            }
          />
          <Route
            path=":slug"
            element={
              <Suspense fallback={null}>
                <WorkPage />
              </Suspense>
            }
          />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </SignalSweepProvider>
    </BrowserRouter>
  );
}
