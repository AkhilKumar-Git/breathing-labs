import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { SettingsProvider } from "@/context/SettingsContext";
import { ThemeSync } from "@/components/ThemeSync";
import { RequireOnboarding } from "@/layout/RequireOnboarding";
import { OnboardingPage } from "@/pages/OnboardingPage";
import { HomePage } from "@/pages/HomePage";
import { PreflightPage } from "@/pages/PreflightPage";
import { TechniquePickerPage } from "@/pages/TechniquePickerPage";
import { SessionPage } from "@/pages/SessionPage";
import { SessionDonePage } from "@/pages/SessionDonePage";
import { SettingsPage } from "@/pages/SettingsPage";
import { ResourcesPage } from "@/pages/ResourcesPage";
import { JourneyPage } from "@/pages/JourneyPage";

export default function App() {
  return (
    <SettingsProvider>
      <ThemeSync />
      <BrowserRouter>
        <Routes>
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route element={<RequireOnboarding />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/:useCase/preflight" element={<PreflightPage />} />
            <Route path="/:useCase/techniques" element={<TechniquePickerPage />} />
            <Route path="/session/:techniqueId" element={<SessionPage />} />
            <Route path="/session/:techniqueId/done" element={<SessionDonePage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/journey" element={<JourneyPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </SettingsProvider>
  );
}
