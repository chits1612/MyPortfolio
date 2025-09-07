import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import TechLogo from '../../../components/TechLogo';

const SkillsMatrix = ({ skills }) => {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const getSkillsByCategory = () => {
    const categories = {
      'Frontend': skills?.filter(skill => ['frontend', 'ui']?.includes(skill?.category)),
      'Backend': skills?.filter(skill => skill?.category === 'backend'),
      'Database': skills?.filter(skill => skill?.category === 'database'),
      'Tools': skills?.filter(skill => skill?.category === 'tools')
    };
    return categories;
  };

  const getProficiencySize = (proficiency) => {
    if (proficiency >= 90) return 'w-12 h-12';
    if (proficiency >= 75) return 'w-10 h-10';
    if (proficiency >= 60) return 'w-8 h-8';
    return 'w-6 h-6';
  };

  const getProficiencyColor = (proficiency) => {
    if (proficiency >= 90) return 'bg-success text-success-foreground';
    if (proficiency >= 75) return 'bg-primary text-primary-foreground';
    if (proficiency >= 60) return 'bg-warning text-warning-foreground';
    return 'bg-secondary text-secondary-foreground';
  };

  const categorizedSkills = getSkillsByCategory();

  return (
    <div className="bg-card rounded-lg p-6 elevation-subtle">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-card-foreground">Skills Matrix</h3>
        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-full bg-success"></div>
            <span>Expert (90%+)</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-full bg-primary"></div>
            <span>Advanced (75%+)</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-full bg-warning"></div>
            <span>Intermediate (60%+)</span>
          </div>
        </div>
      </div>
      <div className="space-y-8">
        {Object.entries(categorizedSkills)?.map(([category, categorySkills]) => (
          <div key={category} className="space-y-4">
            <h4 className="font-medium text-card-foreground flex items-center space-x-2">
              <Icon 
                name={
                  category === 'Frontend' ? 'Monitor' :
                  category === 'Backend' ? 'Server' :
                  category === 'Database'? 'Database' : 'Wrench'
                } 
                size={16} 
                className="text-primary" 
              />
              <span>{category}</span>
              <span className="text-xs text-muted-foreground">({categorySkills?.length})</span>
            </h4>
            
            <div className="flex flex-wrap gap-3">
              {categorySkills?.map((skill) => (
                <div
                  key={skill?.id}
                  className="relative"
                  onMouseEnter={() => setHoveredSkill(skill?.id)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  <div className={`
                    ${getProficiencySize(skill?.proficiency)} 
                    ${getProficiencyColor(skill?.proficiency)}
                    rounded-lg flex items-center justify-center cursor-pointer p-2
                    transition-all duration-normal hover:scale-110 hover:elevation-interactive
                  `}>
                    <TechLogo
                      name={skill?.name}
                      logoUrl={skill?.logoUrl}
                      fallbackIcon={skill?.icon}
                      size="w-6 h-6"
                    />
                  </div>
                  
                  {hoveredSkill === skill?.id && (
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-10">
                      <div className="bg-popover text-popover-foreground px-3 py-2 rounded-lg shadow-lg border border-border min-w-max">
                        <div className="flex items-center space-x-2 mb-1">
                          <TechLogo
                            name={skill?.name}
                            logoUrl={skill?.logoUrl}
                            fallbackIcon={skill?.icon}
                            size="w-4 h-4"
                          />
                          <div className="text-sm font-medium">{skill?.name}</div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {skill?.proficiency}% • {skill?.experience} years
                        </div>
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2">
                          <div className="border-4 border-transparent border-t-popover"></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsMatrix;