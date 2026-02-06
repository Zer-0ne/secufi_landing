import { Routes, Route, Navigate } from "react-router-dom";
import AdvisorSignup from "./pages/AdvisorSignup";
import AllFeatures from "./pages/AllFeatures";
import About from "./pages/About";
import Security from "./pages/Security";
import ForAdvisorsPage from "./pages/ForAdvisorsPage";
import Legal from "./pages/Legal";

// Components
import Navigation from "./components/layout/Navigation";
import {
  HeroEnhanced,
  SocialProofBar,
  ProblemStatement,
  ProductShowcase,
  Features,
  JourneyTimeline,
  TrustSecurity,
  Testimonials,
  ForAdvisors,
  CTA,
  Footer,
  Form
} from "./components/landing";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Navigation />

            <div className="min-h-screen bg-surface overflow-hidden">
              {/* 1. The Promise */}
              <HeroEnhanced />
              
              {/* 2. The Validation */}
              <SocialProofBar />

              {/* 3. The Why */}
              <ProblemStatement />
              
              {/* 4. The Solution */}
              <ProductShowcase />

              {/* 5. The How */}
              <Features />
              
              {/* 6. The Process */}
              <JourneyTimeline />

              {/* 7. Trust & Security (Kept here per request) */}
              <TrustSecurity />
              
              {/* 8. Social Proof */}
              <Testimonials />

              {/* 9. B2B / Professional Banner */}
              <ForAdvisors />
              
              {/* 10. Final Push */}
              <CTA />

              {/* 11. Footer */}
              <Footer />
            </div>
          </>
        }
      />

      <Route path="/contact" element={<Form />} />
      <Route path="/advisor-signup" element={<AdvisorSignup />} />
      <Route path="/features" element={<AllFeatures />} />
      <Route path="/legal" element={<Legal />} />
      <Route
        path="/privacy-policy"
        element={<Navigate to="/legal#privacy" replace />}
      />
      <Route
        path="/terms-of-service"
        element={<Navigate to="/legal#terms" replace />}
      />
      <Route path="/about" element={<About />} />
      <Route path="/security" element={<Security />} />
      <Route path="/advisors" element={<ForAdvisorsPage />} />
      <Route path="/for-advisors" element={<Navigate to="/advisors" replace />} />
    </Routes>
  );
}

export default App;