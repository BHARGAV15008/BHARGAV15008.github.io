import { Switch, Route } from "wouter";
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

function Router() {
  return (
    <div className="min-h-screen bg-cyber-darker text-slate-50 font-sans overflow-x-hidden">
      {/* Matrix Background Animation */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="matrix-rain matrix-animation text-matrix-green font-mono text-xs leading-none whitespace-pre">
            01101001 01101110 01110100 01110010 01110101 01100100 01100101 01110010<br/>
            01100001 01101100 01100101 01110010 01110100 00100000 01100100 01100101 01110100 01100101 01100011 01110100 01100101 01100100<br/>
            01100001 01100011 01100011 01100101 01110011 01110011 00100000 01100111 01110010 01100001 01101110 01110100 01100101 01100100<br/>
            01110011 01111001 01110011 01110100 01100101 01101101 00100000 01100010 01110010 01100101 01100001 01100011 01101000<br/>
          </div>
        </div>
      </div>

      <Navbar />
      
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/projects" component={Projects} />
        <Route path="/tools" component={Tools} />
        <Route path="/skills" component={Skills} />
        <Route path="/blog" component={Blog} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>

      <Footer />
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
