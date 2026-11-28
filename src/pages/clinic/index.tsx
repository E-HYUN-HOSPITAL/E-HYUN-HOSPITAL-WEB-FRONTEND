import { Navigate, useLocation } from "react-router-dom";
import { ClinicPageView } from "../../components/clinic/ClinicPageView";
import { CLINIC_PAGES, LEGACY_REDIRECTS } from "../../data/clinic-pages";

const normalize = (p: string) => p.replace(/\/+$/, "") || "/";

const ClinicRoute = () => {
  const { pathname } = useLocation();
  const path = normalize(pathname);

  const page = CLINIC_PAGES.find((p) => p.path === path);
  if (page) return <ClinicPageView page={page} />;

  // 예전 주소 → 새 주소
  const legacy =
    LEGACY_REDIRECTS.find((r) => r.from === path) ??
    LEGACY_REDIRECTS.find((r) => path.startsWith(r.from + "/"));
  if (legacy) return <Navigate to={legacy.to} replace />;

  return <Navigate to="/" replace />;
};

export default ClinicRoute;
