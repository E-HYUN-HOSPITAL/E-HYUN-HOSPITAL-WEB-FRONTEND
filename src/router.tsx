import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";

import { lazy, Suspense } from "react";

const MainPage = lazy(() => import("./page/mainPage/MainPage"));
const ClinicRoute = lazy(() => import("./pages/clinic"));

const Loading = () => (
  <div style={{ paddingTop: "10rem", textAlign: "center" }}>Loading...</div>
);

export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route
        path="/"
        element={
          <Suspense fallback={<Loading />}>
            <MainPage />
          </Suspense>
        }
      />
      {/* 진료·시술 페이지 + 예전 주소 자동 이동 */}
      <Route
        path="*"
        element={
          <Suspense fallback={<Loading />}>
            <ClinicRoute />
          </Suspense>
        }
      />
    </>,
  ),
);
