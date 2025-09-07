import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const CareerStats = ({ isVisible }) => {
  const [counters, setCounters] = useState({
    experience: 0,
    projects: 0,
    technologies: 0,
    clients: 0
  });

  const finalValues = {
    experience: 3,
    projects: 15,
    technologies: 12,
    clients: 8
  };

  const stats = [
    {
      key: 'experience',
      label: 'Years Experience',
      value: counters?.experience,
      suffix: '+',
      icon: 'Calendar',
      color: 'text-primary'
    },
    {
      key: 'projects',
      label: 'Projects Completed',
      value: counters?.projects,
      suffix: '+',
      icon: 'Code',
      color: 'text-success'
    },
    {
      key: 'technologies',
      label: 'Technologies',
      value: counters?.technologies,
      suffix: '+',
      icon: 'Layers',
      color: 'text-warning'
    },
    {
      key: 'clients',
      label: 'Happy Clients',
      value: counters?.clients,
      suffix: '+',
      icon: 'Users',
      color: 'text-accent'
    }
  ];

  useEffect(() => {
    if (!isVisible) return;

    const animateCounters = () => {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const stepDuration = duration / steps;

      let currentStep = 0;
      const interval = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        const easeOutProgress = 1 - Math.pow(1 - progress, 3);

        setCounters({
          experience: Math.floor(finalValues?.experience * easeOutProgress),
          projects: Math.floor(finalValues?.projects * easeOutProgress),
          technologies: Math.floor(finalValues?.technologies * easeOutProgress),
          clients: Math.floor(finalValues?.clients * easeOutProgress)
        });

        if (currentStep >= steps) {
          clearInterval(interval);
          setCounters(finalValues);
        }
      }, stepDuration);

      return () => clearInterval(interval);
    };

    const timer = setTimeout(animateCounters, 500);
    return () => clearTimeout(timer);
  }, [isVisible]);

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      className="bg-card rounded-xl p-6 elevation-interactive border border-border mb-12"
    >
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-foreground mb-2">Career Highlights</h3>
        <p className="text-muted-foreground">Key metrics from my professional journey</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats?.map((stat, index) => (
          <motion.div
            key={stat?.key}
            variants={itemVariants}
            className="text-center group"
          >
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg 
              bg-muted group-hover:bg-primary/10 transition-colors duration-300 mb-3`}>
              <Icon 
                name={stat?.icon} 
                size={24} 
                className={`${stat?.color} group-hover:scale-110 transition-transform duration-300`}
              />
            </div>
            <div className={`text-2xl md:text-3xl font-bold ${stat?.color} mb-1`}>
              {stat?.value}{stat?.suffix}
            </div>
            <div className="text-sm text-muted-foreground font-medium">
              {stat?.label}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default CareerStats;