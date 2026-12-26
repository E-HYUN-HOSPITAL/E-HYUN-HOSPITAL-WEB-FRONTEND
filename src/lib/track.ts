// Ad/analytics events (GA4, Meta Pixel, Naver)
type AnyFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: AnyFn;
    fbq?: AnyFn;
    wcs?: { trans?: (conv: { type: string }) => void; inflow?: AnyFn };
    wcs_do?: (nasa: Record<string, unknown>) => void;
  }
}

/**
 * Naver ad conversion (wcs.trans script).
 * Types come from Naver's guide: call, inquiry, schedule, location.
 * https://naver.github.io/conversion-tracking/pages/01_script_guide_wcstrans/
 */
const naverConversion = (type: string) => {
  window.wcs?.trans?.({ type });
};

const safe = (fn: () => void) => {
  try {
    fn();
  } catch {
    /* ignore tracking errors */
  }
};

/** SPA page view */
export const trackPageView = () => {
  safe(() => window.fbq?.("track", "PageView"));
  safe(() => {
    if (window.wcs && window.wcs_do) window.wcs_do({});
  });
};

/** phone click */
export const trackPhoneClick = () => {
  safe(() => window.gtag?.("event", "phone_call_click"));
  safe(() => window.fbq?.("track", "Contact", { method: "phone" }));
  safe(() => naverConversion("call"));
};

/** kakao click */
export const trackKakaoClick = () => {
  safe(() => window.gtag?.("event", "kakao_click"));
  safe(() => window.fbq?.("track", "Contact", { method: "kakao" }));
  safe(() => naverConversion("inquiry"));
};

/** naver booking click */
export const trackNaverBookingClick = () => {
  safe(() => window.gtag?.("event", "naver_booking_click"));
  safe(() => window.fbq?.("track", "Contact", { method: "naver_booking" }));
  safe(() => naverConversion("schedule"));
};

/** directions click */
export const trackDirectionsClick = () => {
  safe(() => window.gtag?.("event", "directions_click"));
  safe(() => naverConversion("location"));
};
