import { useEffect } from "react";
import AppRoutes from "./routes/AppRoutes";
import useAuthStore from "./stores/authStore";

function App() {
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const loading = useAuthStore((state) => state.loading);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#faf9f8]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#e5d9d5] border-t-[#4A2530]" />
        <p className="text-sm font-medium text-zinc-500">Loading...</p>
      </div>
    );
  }

  return <AppRoutes />;
}

export default App;