import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Player } from '@lottiefiles/react-lottie-player';


const SkillsPreview = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: 'Monitor',
      skills: [
        { name: 'Angular', level: 85, icon: 'Triangle' },
        { name: 'TypeScript', level: 82, icon: 'Code' },
        { name: 'HTML/CSS', level: 90, icon: 'Layout' },
        { name: 'JavaScript', level: 88, icon: 'Zap' }
      ]
    },
    {
      title: 'Backend Development',
      icon: 'Server',
      skills: [
        { name: 'Java', level: 60, icon: 'Coffee' },
        { name: 'Spring Boot', level: 60, icon: 'Leaf' },
        { name: 'REST APIs', level: 70, icon: 'Globe' },
        { name: 'Microservices', level: 40, icon: 'Boxes' }
      ]
    },
    
    {
      title: 'Database & Tools',
      icon: 'Database',
      skills: [
        { name: 'MySQL', level: 85, icon: 'Database' },
        { name: 'PostgreSQL', level: 80, icon: 'HardDrive' },
        { name: 'Git', level: 90, icon: 'GitBranch' },
        { name: 'Docker', level: 75, icon: 'Container' }
      ]
    }
  ];

  const handleViewAllSkills = () => {
    const skillsElement = document.querySelector('#skills');
    if (skillsElement) {
      skillsElement?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section id='skills' className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Technical Skills
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            A comprehensive overview of my technical expertise across fullstack development
          </p>
          {/* <Button
            variant="outline"
            size="lg"
            onClick={handleViewAllSkills}
            iconName="ArrowRight"
            iconPosition="right"
          >
            View Detailed Skills
          </Button> */}
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillCategories?.map((category, categoryIndex) => (
            <motion.div
              key={category?.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              className="bg-card p-8 rounded-xl elevation-subtle hover:elevation-interactive transition-all duration-300"
            >
              {/* Category Header */}
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                  <Icon name={category?.icon} size={24} className="text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {category?.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category?.skills?.map((skill, skillIndex) => (
                  <motion.div
                    key={skill?.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: (categoryIndex * 0.2) + (skillIndex * 0.1)
                    }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <Icon
                          name={skill?.icon}
                          size={16}
                          className="text-muted-foreground mr-2"
                        />
                        <span className="text-sm font-medium text-foreground">
                          {skill?.name}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {skill?.level}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-muted rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill?.level}%` }}
                        transition={{
                          duration: 1,
                          delay: (categoryIndex * 0.2) + (skillIndex * 0.1) + 0.3,
                          ease: "easeOut"
                        }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300 group-hover:shadow-lg"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Technology Stack Icons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-semibold text-foreground mb-8">
            Technologies I Work With
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
            {/* Left Column: Tech Stack Logos from CDN */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6">
              {[
                { name: 'Java', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/java.svg' },
                { name: 'Angular', icon: 'https://cdn.simpleicons.org/angular/DD0031' },
                { name: 'TypeScript', icon: 'https://cdn.simpleicons.org/typescript/3178C6' },
                { name: 'Spring', icon: 'https://cdn.simpleicons.org/spring/6DB33F' },
                { name: 'MySQL', icon: 'https://cdn.simpleicons.org/mysql/4479A1' },
                { name: 'Docker', icon: 'https://cdn.simpleicons.org/docker/2496ED' },
                { name: 'AWS', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/amazonwebservices.svg' },
                { name: 'Git', icon: 'https://cdn.simpleicons.org/git/F05032' },
                { name: 'MongoDB', icon: 'https://cdn.simpleicons.org/mongodb/47A248' },
              ]?.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                    ease: 'easeOut',
                  }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 bg-card rounded-xl flex items-center justify-center elevation-subtle hover:elevation-interactive transition-all duration-300 cursor-pointer group p-2"
                  title={tech.name}
                >
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="w-full h-full object-contain"
                  />
                </motion.div>
              ))}
            </div>

            {/* Right Column: Developer Illustration with Animation */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <Player
                loop
                autoplay
                src='/assets/developer.json'
                className="w-72 h-72 sm:w-96 sm:h-96"

              />
            </motion.div>
          </div>
        </motion.div>


      </div>
    </section>
  );
};

export default SkillsPreview;