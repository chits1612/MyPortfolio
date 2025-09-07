import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ContactStats = () => {
  const [animatedStats, setAnimatedStats] = useState({
    projects: 0,
    clients: 0,
    experience: 0,
    response: 0
  });

  const finalStats = {
    projects: 45,
    clients: 32,
    experience: 3,
    response: 24
  };

  const statsData = [
    {
      key: 'projects',
      icon: 'Code',
      label: 'Projects Completed',
      value: animatedStats?.projects,
      suffix: '+',
      color: 'text-primary'
    },
    {
      key: 'clients',
      icon: 'Users',
      label: 'Happy Clients',
      value: animatedStats?.clients,
      suffix: '+',
      color: 'text-success'
    },
    {
      key: 'experience',
      icon: 'Calendar',
      label: 'Years Experience',
      value: animatedStats?.experience,
      suffix: '+',
      color: 'text-warning'
    },
    {
      key: 'response',
      icon: 'Clock',
      label: 'Hour Response',
      value: animatedStats?.response,
      suffix: 'h',
      color: 'text-accent'
    }
  ];

  useEffect(() => {
    const animateStats = () => {
      const duration = 2000; // 2 seconds
      const steps = 60; // 60 steps for smooth animation
      const stepDuration = duration / steps;

      let currentStep = 0;

      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);

        setAnimatedStats({
          projects: Math.floor(finalStats?.projects * easeOutQuart),
          clients: Math.floor(finalStats?.clients * easeOutQuart),
          experience: Math.floor(finalStats?.experience * easeOutQuart),
          response: Math.floor(finalStats?.response * easeOutQuart)
        });

        if (currentStep >= steps) {
          clearInterval(timer);
          setAnimatedStats(finalStats);
        }
      }, stepDuration);

      return () => clearInterval(timer);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateStats();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    const element = document.getElementById('contact-stats');
    if (element) {
      observer?.observe(element);
    }

    return () => {
      if (element) {
        observer?.unobserve(element);
      }
    };
  }, []);

  return (
    <div id="contact-stats" className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      {statsData?.map((stat, index) => (
        <div
          key={stat?.key}
          className="text-center p-6 bg-card rounded-lg border border-border hover:border-primary/20 transition-all duration-fast hover:elevation-interactive"
          style={{
            animationDelay: `${index * 100}ms`
          }}
        >
          <div className={`w-12 h-12 mx-auto mb-4 rounded-lg bg-muted/50 flex items-center justify-center ${stat?.color}`}>
            <Icon name={stat?.icon} size={24} />
          </div>
          
          <div className="space-y-1">
            <div className={`text-2xl font-bold ${stat?.color}`}>
              {stat?.value}{stat?.suffix}
            </div>
            <p className="text-sm text-muted-foreground font-medium">
              {stat?.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactStats;