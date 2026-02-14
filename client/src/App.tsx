import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Dashboard from "@/pages/dashboard";
import MergePage from "@/pages/dashboard/merge";
import SplitPage from "@/pages/dashboard/split";
import SignPage from "@/pages/dashboard/sign";
import AIEditPage from "@/pages/dashboard/ai-edit";
import HistoryPage from "@/pages/dashboard/history";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/dashboard/merge" component={MergePage} />
      <Route path="/dashboard/split" component={SplitPage} />
      <Route path="/dashboard/sign" component={SignPage} />
      <Route path="/dashboard/ai" component={AIEditPage} />
      <Route path="/dashboard/history" component={HistoryPage} />
      <Route component={NotFound} />
    </Switch>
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
