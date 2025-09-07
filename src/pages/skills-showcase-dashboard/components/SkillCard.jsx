import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import TechLogo from '../../../components/TechLogo';

const SkillCard = ({ skill, index }) => {
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      const progressTimer = setTimeout(() => {
        setAnimatedProgress(skill?.proficiency);
      }, 200 + index * 100);
      
      return () => clearTimeout(progressTimer);
    }, 100);

    return () => clearTimeout(timer);
  }, [skill?.proficiency, index]);

  const getProficiencyColor = (level) => {
    if (level >= 90) return 'bg-success';
    if (level >= 75) return 'bg-primary';
    if (level >= 60) return 'bg-warning';
    return 'bg-secondary';
  };

  const getProficiencyLabel = (level) => {
    if (level >= 90) return 'Expert';
    if (level >= 75) return 'Advanced';
    if (level >= 60) return 'Intermediate';
    return 'Beginner';
  };

  return (
    <div className={`bg-card rounded-lg p-6 elevation-subtle hover:elevation-interactive transition-all duration-normal animate-fade-in ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center p-2">
            <TechLogo
              name={skill?.name}
              logoUrl={skill?.logoUrl}
              fallbackIcon={skill?.icon}
              size="w-8 h-8"
            />
          </div>
          <div>
            <h3 className="font-semibold text-card-foreground">{skill?.name}</h3>
            <p className="text-sm text-muted-foreground">{skill?.experience} years</p>
          </div>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          skill?.proficiency >= 90 ? 'bg-success/10 text-success' :
          skill?.proficiency >= 75 ? 'bg-primary/10 text-primary' :
          skill?.proficiency >= 60 ? 'bg-warning/10 text-warning': 'bg-secondary/10 text-secondary'
        }`}>
          {getProficiencyLabel(skill?.proficiency)}
        </span>
      </div>
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-card-foreground">Proficiency</span>
          <span className="text-sm text-muted-foreground">{skill?.proficiency}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-slower ${getProficiencyColor(skill?.proficiency)}`}
            style={{ width: `${animatedProgress}%` }}
          />
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">{skill?.description}</p>
        <div className="flex flex-wrap gap-2">
          {skill?.projects?.map((project, idx) => (
            <span 
              key={idx}
              className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
            >
              {project}
            </span>
          ))}
        </div>
      </div>
      {skill?.certifications && skill?.certifications?.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Award" size={16} className="text-accent" />
            <span className="text-sm font-medium text-card-foreground">Certifications</span>
          </div>
          <div className="mt-2 space-y-1">
            {skill?.certifications?.map((cert, idx) => (
              <div key={idx} className="text-xs text-muted-foreground">
                {cert}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillCard;