import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes, useParams } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import HundredDays from "./pages/HundredDays.tsx";
import HundredDaysQA from "./pages/HundredDaysQA.tsx";
import HundredDaysHub from "./pages/HundredDaysHub.tsx";
import Hub from "./pages/Hub.tsx";
import CheatSheetDetail from "./pages/CheatSheetDetail.tsx";
import IDP from "./pages/IDP.tsx";
import PlatformOSS from "./pages/PlatformOSS.tsx";
import QualityEngineering from "./pages/QualityEngineering.tsx";
import NotFound from "./pages/NotFound.tsx";
import ScrollToTop from "./components/ScrollToTop";
import { lazy, Suspense } from "react";
import type { ComponentType, LazyExoticComponent } from "react";

const dayModules = import.meta.glob("./pages/hundred-days/Day*.tsx");

const dayPages = Object.fromEntries(
  Object.entries(dayModules)
    .map(([path, loader]) => {
      const match = path.match(/Day(\d+)\.tsx$/);

      if (!match) {
        return null;
      }

      return [Number(match[1]), lazy(loader as () => Promise<{ default: ComponentType }>)];
    })
    .filter((entry): entry is [number, LazyExoticComponent<ComponentType>] => entry !== null)
);

const QaLessonPage = lazy(() => import("./components/hundred-days/QaLessonPage"));

const QaDayRoute = () => {
  const { day } = useParams();
  const n = Number(day);
  if (!Number.isInteger(n) || n < 1 || n > 100) return <NotFound />;
  return (
    <Suspense fallback={<DayFallback />}>
      <QaLessonPage key={n} day={n} />
    </Suspense>
  );
};

const queryClient = new QueryClient();

const DayFallback = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <p className="text-muted-foreground">Loading...</p>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/100-days" element={<HundredDaysHub />} />
          <Route path="/100-days/platform" element={<HundredDays />} />
          <Route path="/hub" element={<Hub />} />
          <Route path="/hub/cheatsheets/:slug" element={<CheatSheetDetail />} />
          <Route path="/platform" element={<PlatformOSS />} />
          <Route path="/qa" element={<QualityEngineering />} />
          {/* <Route path="/idp" element={<IDP />} /> Temporarily hidden */}
          {Array.from({ length: 100 }, (_, i) => {
            const day = i + 1;
            const DayComponent = dayPages[day];
            return (
              <Route
                key={day}
                path={`/100-days/day/${day}`}
                element={
                  <Suspense fallback={<DayFallback />}>
                    <DayComponent />
                  </Suspense>
                }
              />
            );
          })}
          <Route path="/100-days/qa" element={<HundredDaysQA />} />
          <Route path="/100-days-qa" element={<Navigate to="/100-days/qa" replace />} />
          <Route path="/100-days-qa/day/:n" element={<Navigate to="/100-days/qa" replace />} />
          <Route path="/100-days/qa/day/:day" element={<QaDayRoute />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
