import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ExperienceCard = ({ experience, position, index, isVisible }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      x: position === 'left' ? -50 : 50,
      y: 20
    },
    visible: { 
      opacity: 1, 
      x: 0,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.2,
        ease: "easeOut"
      }
    }
  };

  const expandVariants = {
    collapsed: { height: 'auto', opacity: 1 },
    expanded: { 
      height: 'auto', 
      opacity: 1,
      transition: { duration: 0.3, ease: "easeInOut" }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      className={`relative bg-card rounded-xl p-6 elevation-interactive hover:elevation-subtle 
        transition-all duration-300 border border-border group
        ${position === 'left' ? 'mr-8 md:mr-16' : 'ml-8 md:ml-16'}`}
    >
      {/* Company Logo */}
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
          <Image 
            src={experience?.companyLogo} 
            alt={`${experience?.company} logo`}
            className="w-8 h-8 object-contain"
          />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {experience?.position}
          </h3>
          <p className="text-primary font-medium">{experience?.company}</p>
          <p className="text-sm text-muted-foreground">{experience?.location}</p>
        </div>
      </div>
      {/* Duration and Employment Type */}
      <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <Icon name="Calendar" size={16} />
          <span>{experience?.duration}</span>
        </div>
        <div className="flex items-center gap-1">
          <Icon name="Clock" size={16} />
          <span>{experience?.type}</span>
        </div>
      </div>
      {/* Brief Description */}
      <p className="text-foreground mb-4 leading-relaxed">
        {experience?.summary}
      </p>
      {/* Technology Stack */}
      <div className="flex flex-wrap gap-2 mb-4">
        {experience?.technologies?.map((tech, techIndex) => (
          <span 
            key={techIndex}
            className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full hover:bg-primary/20 transition-colors cursor-default"
          >
            {tech}
          </span>
        ))}
      </div>
      {/* Key Achievements Preview */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-medium text-foreground">Key Achievements</h4>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
            className="text-xs"
          >
            {isExpanded ? 'Show Less' : 'Show More'}
          </Button>
        </div>
        
        <motion.div
          variants={expandVariants}
          animate={isExpanded ? "expanded" : "collapsed"}
          className="overflow-hidden"
        >
          <ul className="space-y-2">
            {(isExpanded ? experience?.achievements : experience?.achievements?.slice(0, 2))?.map((achievement, achIndex) => (
              <li key={achIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Icon name="ArrowRight" size={14} className="text-primary mt-0.5 flex-shrink-0" />
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
          
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-4 pt-4 border-t border-border"
            >
              <div className="grid grid-cols-2 gap-4">
                {experience?.metrics?.map((metric, metricIndex) => (
                  <div key={metricIndex} className="text-center">
                    <div className="text-2xl font-bold text-primary">{metric?.value}</div>
                    <div className="text-xs text-muted-foreground">{metric?.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
      {/* Arrow indicator for desktop */}
      <div className={`hidden md:block absolute top-8 ${
        position === 'left' ? 'right-0 translate-x-full' : 'left-0 -translate-x-full'
      }`}>
        <div className={`w-0 h-0 border-t-8 border-b-8 border-transparent ${
          position === 'left' ? 'border-l-8 border-l-card' : 'border-r-8 border-r-card'
        }`} />
      </div>
    </motion.div>
  );
};

export default ExperienceCard;