// 사전 렌더링으로 미리 넣어 둔 첫 화면 (scripts/prerender.mjs 가 만든다)
const rootEl = document.getElementById("root");
let initialHtml =
  rootEl && rootEl.hasAttribute("data-prerendered") ? rootEl.innerHTML : "";

export const getInitialHtml = () => initialHtml;
export const clearInitialHtml = () => {
  initialHtml = "";
};
