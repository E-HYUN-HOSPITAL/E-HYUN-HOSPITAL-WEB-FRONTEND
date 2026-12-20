import "./App.css";

import { RouterProvider } from "react-router-dom";
import { useEffect } from "react";
import { router } from "./router";
import { clearInitialHtml } from "./lib/prerendered";
import { trackPageView } from "./lib/track";
import { MobileBottomBar } from "./components/common/mobileBottomBar/MobileBottomBar";

// count in-app navigation as page views
let lastPath = window.location.pathname;
router.subscribe((state) => {
  const path = state.location.pathname;
  if (path !== lastPath) {
    lastPath = path;
    trackPageView();
  }
});

function App() {
  // 첫 화면이 그려진 뒤에는 미리 만든 화면을 버린다
  useEffect(() => {
    const t = window.setTimeout(clearInitialHtml, 3000);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <>
      <RouterProvider router={router} />
      <MobileBottomBar />
    </>
  );
}

export default App;
