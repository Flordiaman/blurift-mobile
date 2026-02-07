import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import LandingPage from "@/pages/LandingPage";
import GamesPage from "@/pages/GamesPage";
import TeamsPage from "@/pages/TeamsPage";
import AdminPage from "@/pages/AdminPage";
import NotFound from "@/pages/not-found";

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <Switch>
          <Route path="/" component={LandingPage} />
          <Route path="/games" component={GamesPage} />
          <Route path="/teams" component={TeamsPage} />
          <Route path="/admin" component={AdminPage} />
          <Route component={NotFound} />
        </Switch>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
