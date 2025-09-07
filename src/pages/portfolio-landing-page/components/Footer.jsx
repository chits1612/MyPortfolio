import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const footerLinks = {
    navigation: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Skills', href: '#skills' },
      { label: 'Projects', href: '#projects' },
      { label: 'Experience', href: '#experience' },
      { label: 'Contact', href: '#contact' }
    ],
    social: [
      { name: 'Github', url: 'https://github.com/chits1612', icon: 'Github' },
      { name: 'LinkedIn', url: 'https://www.linkedin.com/in/chitranjan-kumar-/', icon: 'Linkedin' },
      { name: 'Email', url: 'mailto:chitranjankr2412@gmail.com', icon: 'Mail' }
    ],
    services: [
      'Web Development',
      'API Development',
      'Database Design',
      'System Architecture',
      'Library Development',
    ]
  };

  const handleNavClick = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-gray-900 dark:bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand & Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-semibold text-sm">CK</span>
                </div>
                <span className="text-xl font-semibold">Chitranjan Kumar</span>
              </div>
              <p className="text-white/80 mb-6 max-w-md">
                Passionate fullstack developer crafting digital solutions with Spring Boot, and Angular. 
                Transforming ideas into scalable, user-friendly applications.
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {footerLinks?.social?.map((social) => (
                  <a
                    key={social?.name}
                    href={social?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-primary transition-all duration-300"
                  >
                    <Icon name={social?.icon} size={18} />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Navigation Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold mb-4">Navigation</h3>
              <ul className="space-y-3">
                {footerLinks?.navigation?.map((link) => (
                  <li key={link?.label}>
                    <button
                      onClick={() => handleNavClick(link?.href)}
                      className="text-white/80 hover:text-white hover:text-primary transition-colors duration-300 text-sm"
                    >
                      {link?.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold mb-4">Services</h3>
              <ul className="space-y-3">
                {footerLinks?.services?.map((service) => (
                  <li key={service}>
                    <span className="text-white/80 text-sm">
                      {service}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-white/80 text-sm mb-4 md:mb-0"
            >
              © {currentYear} Chitranjan Kumar. All rights reserved.
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center space-x-6"
            >
              <span className="text-white/80 text-sm">
                Made with ❤️ by Chitranjan Kumar
              </span>
              <button
                onClick={handleScrollToTop}
                className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors duration-300"
                aria-label="Scroll to top"
              >
                <Icon name="ArrowUp" size={16} />
              </button>
            </motion.div>
          </div>
        </div>

        {/* Availability Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-success/20 border border-success/30 rounded-lg p-4 mb-8"
        >
          <div className="flex items-center justify-center">
            <div className="w-2 h-2 bg-success rounded-full mr-3 animate-pulse"></div>
            <span className="text-white text-sm font-medium">
              Currently available for freelance projects and full-time opportunities
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;