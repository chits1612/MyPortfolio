import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsPreview from './components/SkillsPreview';
import ProjectsPreview from './components/ProjectsPreview';
import ExperiencePreview from './components/ExperiencePreview';
import ContactPreview from './components/ContactPreview';
import Footer from './components/Footer';

const PortfolioLandingPage = () => {
  useEffect(() => {
    // Smooth scrolling for anchor links
    const handleSmoothScroll = (e) => {
      const href = e?.target?.getAttribute('href');
      if (href && href?.startsWith('#')) {
        e?.preventDefault();
        const element = document.querySelector(href);
        if (element) {
          element?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    };

    // Add event listeners for smooth scrolling
    const links = document.querySelectorAll('a[href^="#"]');
    links?.forEach(link => {
      link?.addEventListener('click', handleSmoothScroll);
    });

    // Cleanup event listeners
    return () => {
      links?.forEach(link => {
        link?.removeEventListener('click', handleSmoothScroll);
      });
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Chitranjan Kumar - Fullstack Developer | Java & Angular Expert</title>
        <meta 
          name="description" 
          content="Experienced fullstack developer specializing in Spring Boot and Angular. 3+ years building scalable web applications. Available for freelance projects and full-time opportunities." 
        />
        <meta name="keywords" content="fullstack developer, java developer, angular developer, spring boot, web development, software engineer" />
        <meta name="author" content="Chitranjan Kumar" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Chitranjan Kumar - Fullstack Developer Portfolio" />
        <meta property="og:description" content="Experienced fullstack developer specializing in Spring Boot and Angular. View my projects and experience." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=630&fit=crop&crop=face" />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="Chitranjan Kumar - Fullstack Developer Portfolio" />
        <meta property="twitter:description" content="Experienced fullstack developer specializing in Spring Boot and Angular." />
        <meta property="twitter:image" content="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=630&fit=crop&crop=face" />
        
        {/* Additional SEO */}
        <link rel="canonical" href="https://chitranjandev.portfolio/portfolio-landing-page" />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Header Navigation */}
        <Header />

        {/* Main Content */}
        <main className="pt-16">
          {/* Hero Section */}
          <HeroSection />

          {/* About Section */}
          <AboutSection />

          {/* Skills Preview */}
          <SkillsPreview />

          {/* Projects Preview */}
          <ProjectsPreview />

          {/* Experience Preview */}
          <ExperiencePreview />

          {/* Contact Preview */}
          <ContactPreview />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default PortfolioLandingPage;