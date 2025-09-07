import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

// Theme Context
const ThemeContext = React.createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      return savedTheme === 'dark' || 
        (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)')?.matches);
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList?.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList?.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();
  const location = useLocation();

  const navigationItems = [
    { id: 'home', label: 'Home', path: '/portfolio-landing-page', scrollTarget: '#home' },
    { id: 'skills', label: 'Skills', path: '/skills-showcase-dashboard', scrollTarget: '#skills' },
    { id: 'projects', label: 'Projects', path: '/project-portfolio-gallery', scrollTarget: '#projects' },
    { id: 'experience', label: 'Experience', path: '/professional-experience-timeline', scrollTarget: '#experience' },
    { id: 'contact', label: 'Contact', path: '/contact-form-interface', scrollTarget: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 10);

      // Update active section based on scroll position
      const sections = navigationItems?.map(item => ({
        id: item?.id,
        element: document.querySelector(item?.scrollTarget)
      }));

      const currentSection = sections?.find(section => {
        if (!section?.element) return false;
        const rect = section?.element?.getBoundingClientRect();
        return rect?.top <= 100 && rect?.bottom >= 100;
      });

      if (currentSection) {
        setActiveSection(currentSection?.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (item) => {
    setIsMobileMenuOpen(false);
    
    if (item?.scrollTarget) {
      const element = document.querySelector(item?.scrollTarget);
      if (element) {
        element?.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  };

  const handleContactClick = () => {
    setIsMobileMenuOpen(false);
    const contactElement = document.querySelector('#contact');
    if (contactElement) {
      contactElement?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const toggleMobileMenu = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-header transition-all duration-normal ${
        isScrolled ? 'bg-background/95 backdrop-blur-sm elevation-subtle' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link 
                to="/portfolio-landing-page" 
                className="flex items-center space-x-2 group"
                onClick={() => handleNavClick(navigationItems?.[0])}
              >
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center transition-transform duration-fast group-hover:scale-105">
                  <span className="text-primary-foreground font-semibold text-sm">CK</span>
                </div>
                <span className="text-xl font-semibold text-foreground">Chitranjan</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigationItems?.map((item) => (
                <button
                  key={item?.id}
                  onClick={() => handleNavClick(item)}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors duration-fast hover:text-primary ${
                    activeSection === item?.id 
                      ? 'text-primary' :'text-muted-foreground'
                  }`}
                >
                  {item?.label}
                  {activeSection === item?.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full transition-all duration-normal" />
                  )}
                </button>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-fast"
                aria-label="Toggle theme"
              >
                <Icon 
                  name={isDarkMode ? "Sun" : "Moon"} 
                  size={20} 
                />
              </button>
              
              <Button
                variant="default"
                size="sm"
                onClick={handleContactClick}
              >
                Get In Touch
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center space-x-2">
              {/* Mobile Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-fast"
                aria-label="Toggle theme"
              >
                <Icon 
                  name={isDarkMode ? "Sun" : "Moon"} 
                  size={20} 
                />
              </button>
              
              <button
                onClick={toggleMobileMenu}
                className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-fast"
                aria-label="Toggle mobile menu"
              >
                <Icon 
                  name={isMobileMenuOpen ? "X" : "Menu"} 
                  size={24} 
                />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-normal overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="px-4 pt-2 pb-4 space-y-1 bg-background/95 backdrop-blur-sm border-t border-border">
            {navigationItems?.map((item) => (
              <button
                key={item?.id}
                onClick={() => handleNavClick(item)}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors duration-fast ${
                  activeSection === item?.id
                    ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                {item?.label}
              </button>
            ))}
            <div className="pt-2">
              <Button
                variant="default"
                size="sm"
                onClick={handleContactClick}
                fullWidth
              >
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </header>
      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-mobile-menu bg-black/20 backdrop-blur-sm md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Header;