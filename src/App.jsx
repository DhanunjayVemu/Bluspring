import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import WeeklyMenu from "./pages/WeeklyMenu";
import NotFound from "./pages/NotFound";
import { MessProvider } from "./context/MessContext";
import { useStaleTabRefresh } from "./utils/useStaleTabRefresh";

export default function App() {
  useStaleTabRefresh();

  return (
    <MessProvider>
      <div className="min-h-screen bg-[var(--color-base)]">
        <Navbar />
        <div className="flex min-h-screen flex-col">
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/weekly" element={<WeeklyMenu />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </div>
      </div>
    </MessProvider>
  );
}
