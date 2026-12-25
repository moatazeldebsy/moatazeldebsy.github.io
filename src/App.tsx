import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import IDP from "./pages/IDP.tsx";
import NotFound from "./pages/NotFound.tsx";
import AuthorNote from "./components/AuthorNote";
import Navbar from "./components/Navbar";
import PageTitle from "./components/PageTitle";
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

const Index = lazy(() => import("./pages/Index.tsx"));
const HundredDays = lazy(() => import("./pages/HundredDays.tsx"));
const HundredDaysQA = lazy(() => import("./pages/HundredDaysQA.tsx"));
const HundredDaysHub = lazy(() => import("./pages/HundredDaysHub.tsx"));
const Hub = lazy(() => import("./pages/Hub.tsx"));
const CheatSheetDetail = lazy(() => import("./pages/CheatSheetDetail.tsx"));
const PlatformOSS = lazy(() => import("./pages/PlatformOSS.tsx"));
const QualityEngineering = lazy(() => import("./pages/QualityEngineering.tsx"));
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

/** The main menu for the learning pages, which don't include it themselves. */
const LearningNavbar = () => {
  const { pathname } = useLocation();
  if (!/^\/(100-days|hub)(\/|$)/.test(pathname)) return null;
  return (
    <>
      <Navbar />
      <div className="h-[68px] bg-background" />
    </>
  );
};

const LessonAuthor = () => {
  const { pathname } = useLocation();
  return /^\/100-days\/(qa\/)?day\//.test(pathname) ? <AuthorNote /> : null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <PageTitle />
        <LearningNavbar />
        <main>
          <Suspense fallback={<DayFallback />}>
            {/* Inside Suspense, so links like /#projects scroll once the page is there. */}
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
            <LessonAuthor />
          </Suspense>
        </main>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
