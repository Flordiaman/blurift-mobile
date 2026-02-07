import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import GamesPage from "@/pages/GamesPage";
import DesignReview from "@/pages/DesignReview";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
        <Toaster />
        <Switch>
          <Route path="/" component={GamesPage} />
          <Route path="/review" component={DesignReview} />
        </Switch>
    </QueryClientProvider>
  );
}

export default App;
