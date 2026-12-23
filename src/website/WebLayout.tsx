import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { NavBar } from "./pages/home/components/NavBar";
import { ScrollToTop } from "../Scrolltop";
import Footer from "./pages/home/components/Footer";
import NiaaChatbot from "./Chatbot";
import PopupDisplay from "./comp/PopupDisplay";
import PageLoader from "./pages/home/components/Loader";

export function WebsiteLayout() {
  return (
    <div className="min-h-screen bg-white">
      <ScrollToTop />
      <NavBar />
      <main className="relative">
        <Suspense fallback={<PageLoader text="Loading page..." inline />}>
          <Outlet />
        </Suspense>
      </main>

      <Footer />

      <NiaaChatbot />
      <PopupDisplay />
    </div>
  );
}
