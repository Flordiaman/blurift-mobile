import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider, useAuth } from "@/lib/auth";
import GamesPage from "@/pages/GamesPage";
import LoginPage from "@/pages/LoginPage";

function AuthGate() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1
            className="font-black text-3xl tracking-tighter text-blue-500 animate-pulse"
            style={{ fontFamily: "Permanent Marker, cursive" }}
          >
            BLURIFT
          </h1>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return (
    <Switch>
      <Route path="/" component={GamesPage} />
      <Route component={GamesPage} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Toaster />
        <AuthGate />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
