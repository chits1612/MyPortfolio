import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import SkillsShowcaseDashboard from './pages/skills-showcase-dashboard';
import ContactFormInterface from './pages/contact-form-interface';
import PortfolioLandingPage from './pages/portfolio-landing-page';
import ProfessionalExperienceTimeline from './pages/professional-experience-timeline';
import ProjectPortfolioGallery from './pages/project-portfolio-gallery';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<PortfolioLandingPage />} />
        <Route path="/skills-showcase-dashboard" element={<SkillsShowcaseDashboard />} />
        <Route path="/contact-form-interface" element={<ContactFormInterface />} />
        <Route path="/portfolio-landing-page" element={<PortfolioLandingPage />} />
        <Route path="/professional-experience-timeline" element={<ProfessionalExperienceTimeline />} />
        <Route path="/project-portfolio-gallery" element={<ProjectPortfolioGallery />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;