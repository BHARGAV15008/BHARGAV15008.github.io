import { useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import Projects from "@/pages/projects";
import Tools from "@/pages/tools";
import Skills from "@/pages/skills";
import Blog from "@/pages/blog";
import Contact from "@/pages/contact";
import NotFound from "@/pages/not-found";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import HudStatusbar from "@/components/layout/hud-statusbar";
import MatrixRain from "@/components/effects/matrix-rain";
import BootSequence from "@/components/effects/boot-sequence";

function Router() {
  const [booted, setBooted] = useState(false);

  return (
    <div className="min-h-screen bg-cyber-darker text-slate-50 font-sans overflow-x-hidden relative">
      {/* Boot intro — decrypts the portfolio */}
      <BootSequence onComplete={() => setBooted(true)} />

      {/* Real-time Matrix Digital Rain */}
      <MatrixRain />
      {/* Cyber grid + CRT layers */}
      <div className="fixed inset-0 pointer-events-none z-0 cyber-grid opacity-30" />
      <div className="fixed inset-0 pointer-events-none z-0 scanlines opacity-20" />
      <div className="fixed inset-0 pointer-events-none z-[45] crt-vignette" />
      <div className="fixed inset-0 pointer-events-none z-[45] noise-overlay" />

      <HudStatusbar />
      <Navbar />

      <main className={booted ? "opacity-100 transition-opacity duration-700" : "opacity-0"}>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/projects" component={Projects} />
            <Route path="/tools" component={Tools} />
            <Route path="/skills" component={Skills} />
            <Route path="/blog" component={Blog} />
            <Route path="/contact" component={Contact} />
            <Route component={NotFound} />
          </Switch>
        </WouterRouter>

        <Footer />
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
