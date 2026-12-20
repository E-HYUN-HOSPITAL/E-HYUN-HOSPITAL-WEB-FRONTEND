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

// 미리 만들어 둔 화면(사전 렌더링)이 있으면, 스크립트가 준비되는 동안 그 화면을 그대로 보여 준다.
// → 첫 접속 때 "Loading..." 으로 깜빡이지 않음. 이후 페이지 이동 때는 쓰지 않는다.
const rootEl = document.getElementById("root");
let initialHtml =
  rootEl && rootEl.hasAttribute("data-prerendered") ? rootEl.innerHTML : "";
export const clearInitialHtml = () => {
  initialHtml = "";
};

const Loading = () =>
  initialHtml ? (
    <div dangerouslySetInnerHTML={{ __html: initialHtml }} />
  ) : (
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
