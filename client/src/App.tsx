import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";
import { SharedStateProvider } from "@/hooks/use-shared-state";
import ScrollToTop from "@/components/layout/ScrollToTop";

// Pages
import LandingPage from "@/pages/LandingPage";
import About from "@/pages/About";
import Pricing from "@/pages/Pricing";
import AuthPage from "@/pages/AuthPage";
import Onboarding from "@/pages/Onboarding";
import Dashboard from "@/pages/Dashboard";
import Studio from "@/pages/Studio";
import ContentCalendar from "@/pages/ContentCalendar";
import Analytics from "@/pages/Analytics";
import Campaigns from "@/pages/Campaigns";
import Strategist from "@/pages/Strategist";
import SterlingAI from "@/pages/SterlingAI";
import Settings from "@/pages/Settings";
import NotFound from "@/pages/not-found";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-white text-primary">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Redirect to="/auth" />;
  }

  if (!user.onboardingCompleted) {
    return <Redirect to="/onboarding" />;
  }

  return <Component />;
}

function OnboardingRoute() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-[#060714] text-primary">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Redirect to="/auth" />;
  }

  if (user.onboardingCompleted) {
    return <Redirect to="/app" />;
  }

  return <Onboarding />;
}

function Router() {
  const { user } = useAuth();
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/about" component={About} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/auth">
        {user ? <Redirect to="/app" /> : <AuthPage />}
      </Route>
      <Route path="/onboarding">
        <OnboardingRoute />
      </Route>
      
      {/* Protected Routes */}
      <Route path="/app">
        <ProtectedRoute component={Dashboard} />
      </Route>
      <Route path="/app/calendar">
        <ProtectedRoute component={ContentCalendar} />
      </Route>
      <Route path="/app/studio">
        <ProtectedRoute component={Studio} />
      </Route>
      <Route path="/app/analytics">
        <ProtectedRoute component={Analytics} />
      </Route>
      <Route path="/app/campaigns">
        <ProtectedRoute component={Campaigns} />
      </Route>
      <Route path="/app/strategist">
        <ProtectedRoute component={Strategist} />
      </Route>
      <Route path="/app/sterling">
        <ProtectedRoute component={SterlingAI} />
      </Route>
      <Route path="/app/settings">
        <ProtectedRoute component={Settings} />
      </Route>
      
      {/* Catch-all */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SharedStateProvider>
        <TooltipProvider>
          <ScrollToTop />
          <Toaster />
          <Router />
        </TooltipProvider>
      </SharedStateProvider>
    </QueryClientProvider>
  );
}

export default App;
