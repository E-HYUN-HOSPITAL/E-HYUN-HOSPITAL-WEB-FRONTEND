import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { initI18n } from "./i18n";

// 새 배포 후 캐시된 옛 파일을 못 찾으면 자동 새로고침
window.addEventListener("vite:preloadError", () => {
  if (!sessionStorage.getItem("chunk-reload")) {
    sessionStorage.setItem("chunk-reload", "1");
    window.location.reload();
  }
});
window.addEventListener("load", () =>
  setTimeout(() => sessionStorage.removeItem("chunk-reload"), 5000),
);

// 외국어판(/en /zh /vi)은 사전을 먼저 받은 뒤 그린다. 한국어는 바로 그린다.
// router 가 언어 경로를 읽으므로 App 은 그 뒤에 불러온다.
initI18n()
  .catch(() => {})
  .then(() => import("./App.tsx"))
  .then(({ default: App }) =>
    createRoot(document.getElementById("root")!).render(
      <StrictMode>
        <App />
      </StrictMode>,
    ),
  );
