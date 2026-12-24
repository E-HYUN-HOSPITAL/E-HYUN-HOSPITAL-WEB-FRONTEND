/** 내부 주소 끝에 "/" 를 붙인다. (/pain → /pain/, /rehab#meal → /rehab/#meal)
 *  GitHub Pages 는 /pain 을 /pain/ 으로 넘기므로, 처음부터 최종 주소를 써야
 *  구글이 "리디렉션이 포함된 페이지"로 빼지 않는다. */
export const withSlash = (to: string) => {
  const m = to.match(/^(\/[^?#]*)(.*)$/);
  return !m || m[1].endsWith("/") ? to : `${m[1]}/${m[2]}`;
};
