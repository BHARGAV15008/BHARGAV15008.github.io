import { lazy, Suspense, useEffect, useState } from "react";
import { Route, Switch, useLocation } from "wouter";
import { ToastProvider } from "@/src/components/ui/ToastProvider";
import { Navbar } from "@/src/components/layout/Navbar";
import { Footer } from "@/src/components/layout/Footer";
import { ResumeModal } from "@/src/components/modals/ResumeModal";
import Home from "@/src/pages/Home";

const Projects = lazy(() => import("@/src/pages/Projects"));
const Tools = lazy(() => import("@/src/pages/Tools"));
const Skills = lazy(() => import("@/src/pages/Skills"));
const Blog = lazy(() => import("@/src/pages/Blog"));
const Contact = lazy(() => import("@/src/pages/Contact"));
const NotFound = lazy(() => import("@/src/pages/NotFound"));

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location]);
  return null;
}

function RouteFallback() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-24 text-center text-sm text-slate-400">
      Loading view...
    </div>
  );
}

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <ToastProvider>
      <div className="min-h-screen flex flex-col bg-[#070b11] text-slate-100">
        <ScrollToTop />
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        <main className="flex-1">
          <Suspense fallback={<RouteFallback />}>
            <Switch>
              <Route path="/" component={Home} />
              <Route path="/projects" component={Projects} />
              <Route path="/tools" component={Tools} />
              <Route path="/skills" component={Skills} />
              <Route path="/blog" component={Blog} />
              <Route path="/contact">
                {() => <Contact onOpenResume={() => setResumeOpen(true)} />}
              </Route>
              <Route component={NotFound} />
            </Switch>
          </Suspense>
        </main>
        <Footer />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </ToastProvider>
  );
}
