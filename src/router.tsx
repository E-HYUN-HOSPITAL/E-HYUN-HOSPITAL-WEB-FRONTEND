import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";

import { lazy, Suspense } from "react";

// 배포 후 예전 화면이 캐시된 폰에서 사라진 파일을 부르면 한 번 새로고침
const retry = <T,>(load: () => Promise<T>) =>
  load().catch((e) => {
    const key = "chunk-reload";
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, "1");
      window.location.reload();
      return new Promise<T>(() => {});
    }
    throw e;
  });

const MainPage = lazy(() => retry(() => import("./page/mainPage/MainPage")));
const ClinicRoute = lazy(() => retry(() => import("./pages/clinic")));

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
