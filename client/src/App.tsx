import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import GamesPage from "@/pages/GamesPage";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
        <Toaster />
        <Switch>
          <Route path="/" component={GamesPage} />
          {/* Fallback to GamesPage for simple SPA feel if needed, or 404 */}
          <Route component={GamesPage} /> 
        </Switch>
    </QueryClientProvider>
  );
}

export default App;
