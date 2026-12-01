import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import Hero3D from "./components/Hero3D";
import FeaturesBento from "./components/FeaturesBento";
import PlatformShowcase from "./components/PlatformShowcase";
import WhyTeamsLoveUs from "./components/WhyTeamsLoveUs";
import Reviews from "./components/Reviews";
import UserShowcase from "./components/UserShowcase";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import Workflow from "./pages/Workflow"; // Dedicated Workflow Page
import PrivacyPolicy from "./pages/PrivacyPolicy"; // Dedicated Privacy Policy Page
import AuthPage from "./pages/AuthPage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import TermsOfService from "./pages/TermsOfService";

// Automatically scrolls to the top on route change unless navigating to a #hash section
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Remove the '#' to get the element ID (e.g., "pricing")
      const targetId = hash.replace("#", "");
      
      // Small delay ensures the Home page sections have finished mounting
      const timer = setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);

      return () => clearTimeout(timer);
    } else {
      // Snap to top for normal page transitions (e.g., /workflow, /privacy-policy)
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white transition-colors duration-300 font-sans selection:bg-indigo-500 selection:text-white flex flex-col">
          {/* Main Route Switcher */}
          <main className="flex-grow">
            <Routes>
              {/* Home Landing Page (Includes Navbar & Footer) */}
              <Route
                path="/"
                element={
                  <div className="flex flex-col min-h-screen">
                    <Navbar />
                    <div className="flex-grow">
                      <div className="pt-20">
                        <Hero3D />
                      </div>
                      <FeaturesBento />
                      <PlatformShowcase />
                      <WhyTeamsLoveUs />
                      <UserShowcase />
                      <Reviews />
                      <Pricing />
                      <FAQ />
                    </div>
                    <Footer />
                  </div>
                }
              />

              {/* Standalone Workflow Page (Includes Navbar & Footer) */}
              <Route
                path="/workflow"
                element={
                  <div className="flex flex-col min-h-screen">
                    <Navbar />
                    <div className="flex-grow pt-20">
                      <Workflow />
                    </div>
                    <Footer />
                  </div>
                }
              />

              {/* Privacy Policy Page (Includes Navbar & Footer) */}
              <Route
                path="/privacy-policy"
                element={
                  <div className="flex flex-col min-h-screen">
                    <Navbar />
                    <div className="flex-grow pt-20">
                      <PrivacyPolicy />
                    </div>
                    <Footer />
                  </div>
                }
              />

              {/* Terms of Service Page (Includes Navbar & Footer) */}
              <Route
                path="/terms-of-service"
                element={
                  <div className="flex flex-col min-h-screen">
                    <Navbar />
                    <div className="flex-grow pt-20">
                      <TermsOfService />
                    </div>
                    <Footer />
                  </div>
                }
              />

              {/* Standalone Auth Pages (NO Navbar, NO Footer - Full Screen Background) */}
              <Route path="/login" element={<AuthPage defaultMode="login" />} />
              <Route path="/signup" element={<AuthPage defaultMode="signup" />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}