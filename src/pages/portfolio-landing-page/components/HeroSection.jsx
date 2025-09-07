import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import { Player } from '@lottiefiles/react-lottie-player';


const HeroSection = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const roles = ['Fullstack Developer', 'Java Intermediate', 'Angular Specialist', 'Problem Solver'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles?.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);


  const handleScrollToContact = () => {
    const contactElement = document.querySelector('#contact');
    if (contactElement) {
      contactElement?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handleScrollToProjects = () => {
    const projectsElement = document.querySelector('#projects');
    if (projectsElement) {
      projectsElement?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-background via-surface to-muted flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-6"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
                Hi, I'm{' '}
                <span className="text-primary">Chitranjan</span>
                <motion.span
                  animate={{
                    rotate: [0, 20, -10, 20, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                  className="inline-block origin-bottom-left"
                >
                  
                  <img width={'50px'} src='https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f44b.png'></img>
                </motion.span>
              </h1>
              <div className="h-16 flex items-center justify-center lg:justify-start">
                <motion.h2
                  key={currentRole}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-secondary"
                >
                  {roles?.[currentRole]}
                </motion.h2>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0"
            >
              Passionate fullstack developer with 3+ years of experience building scalable web applications using Spring Boot and Angular.
               I transform complex business requirements into elegant, user-friendly solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button
                variant="default"
                size="lg"
                onClick={handleScrollToProjects}
                iconName="Eye"
                iconPosition="right"
                className="animate-pulse hover:animate-none"
              >
                View My Work
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handleScrollToContact}
                iconName="MessageCircle"
                iconPosition="right"
              >
                Get In Touch
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex gap-6 justify-center lg:justify-start mt-8"
            >
              {[
                { name: 'Github', url: 'https://github.com/chits1612' },
                { name: 'Linkedin', url: 'https://linkedin.com/in/chitranjan-kumar/' },
                { name: 'Mail', url: 'mailto:chitranjan2412@gmail.com' },
              ]?.map((social) => (
                <a
                  key={social?.name}
                  href={social?.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-card rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 elevation-subtle hover:elevation-interactive"
                >
                  <Icon name={social?.name} size={20} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Minimalist Interactive Design */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <motion.div
                animate={{
                  rotate: [0, 2, -2, 0],
                  scale: [1, 1.01, 1]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative z-10 group cursor-pointer"
              >
                {/* Main Interactive Design */}
                <div className="w-80 h-80 sm:w-96 sm:h-96 relative">
                  {/* Outer Ring */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30"
                  />

                  {/* Inner Ring */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-4 rounded-full border border-accent/40"
                  />

                  {/* Center Circle */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="absolute inset-12 rounded-full bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20 backdrop-blur-sm elevation-interactive flex items-center justify-center group-hover:from-primary/30 group-hover:via-accent/20 group-hover:to-secondary/30 transition-all duration-500"
                  >
                    {/* Initials */}
                    {/* Center Circle */}
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="absolute inset-12 rounded-full bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20 backdrop-blur-sm elevation-interactive flex items-center justify-center group-hover:from-primary/30 group-hover:via-accent/20 group-hover:to-secondary/30 transition-all duration-500"
                    >

                      <Player
                        loop
                        autoplay
                        src='/assets/hero-loader.json'
                        className="w-72 h-72 sm:w-96 sm:h-96"

                      />
                    </motion.div>

                  </motion.div>

                  {/* Floating Tech Icons */}
                  <motion.div
                    animate={{
                      y: [0, -15, 0],
                      rotate: [0, 10, 0]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute -top-2 right-8 w-12 h-12 bg-primary rounded-full flex items-center justify-center elevation-interactive group-hover:bg-primary/80 transition-colors duration-300"
                  >
                    <Icon name="Code2" size={20} color="white" />
                  </motion.div>

                  <motion.div
                    animate={{
                      y: [0, 12, 0],
                      rotate: [0, -8, 0]
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1
                    }}
                    className="absolute bottom-4 -left-2 w-10 h-10 bg-accent rounded-full flex items-center justify-center elevation-interactive group-hover:bg-accent/80 transition-colors duration-300"
                  >
                    <Icon name="Zap" size={16} color="white" />
                  </motion.div>

                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                      x: [0, 5, 0]
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2
                    }}
                    className="absolute top-1/2 -right-4 w-8 h-8 bg-secondary rounded-full flex items-center justify-center elevation-interactive group-hover:bg-secondary/80 transition-colors duration-300"
                  >
                    <Icon name="Sparkles" size={14} color="white" />
                  </motion.div>
                </div>
              </motion.div>

              {/* Background Glow Effect */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.1, 0.2, 0.1]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-accent blur-3xl opacity-10"
              />
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center text-muted-foreground"
          >
            <span className="text-sm mb-2">Scroll Down</span>
            <Icon name="ChevronDown" size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;