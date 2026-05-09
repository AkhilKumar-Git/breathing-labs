import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getOnboardingDone } from "@/lib/storage";

export function RequireOnboarding() {
  const location = useLocation();
  if (!getOnboardingDone()) {
    return <Navigate to="/onboarding" replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
}
