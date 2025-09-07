import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const SkillsOverview = ({ skills }) => {
  const [animatedStats, setAnimatedStats] = useState({
    totalSkills: 0,
    yearsExperience: 0,
    projectsCompleted: 0,
    certifications: 0
  });

  const stats = {
    totalSkills: skills?.length,
    yearsExperience: 3,
    projectsCompleted: 25,
    certifications: 8
  };

  useEffect(() => {
    const animateStats = () => {
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        
        setAnimatedStats({
          totalSkills: Math.floor(stats?.totalSkills * progress),
          yearsExperience: Math.floor(stats?.yearsExperience * progress),
          projectsCompleted: Math.floor(stats?.projectsCompleted * progress),
          certifications: Math.floor(stats?.certifications * progress)
        });

        if (currentStep >= steps) {
          clearInterval(timer);
          setAnimatedStats(stats);
        }
      }, stepDuration);

      return () => clearInterval(timer);
    };

    const timeout = setTimeout(animateStats, 500);
    return () => clearTimeout(timeout);
  }, [skills?.length]);

  const overviewCards = [
    {
      icon: 'Code2',
      label: 'Technical Skills',
      value: animatedStats?.totalSkills,
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      icon: 'Calendar',
      label: 'Years Experience',
      value: animatedStats?.yearsExperience,
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      icon: 'FolderOpen',
      label: 'Projects Completed',
      value: animatedStats?.projectsCompleted,
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      icon: 'Award',
      label: 'Certifications',
      value: animatedStats?.certifications,
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {overviewCards?.map((card, index) => (
        <div 
          key={card?.label}
          className="bg-card rounded-lg p-6 elevation-subtle hover:elevation-interactive transition-all duration-normal animate-fade-in"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${card?.bgColor}`}>
              <Icon name={card?.icon} size={20} className={card?.color} />
            </div>
          </div>
          <div className="space-y-1">
            <div className={`text-2xl font-bold ${card?.color}`}>
              {card?.value}
              {card?.label === 'Years Experience' && '+'}
            </div>
            <div className="text-sm text-muted-foreground">{card?.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkillsOverview;