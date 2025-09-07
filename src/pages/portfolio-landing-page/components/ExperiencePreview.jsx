import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
  const handleButtonClick = () => {
    window.location.href = 'mailto:chitranjankr2412@gmail.com';
  };
    const handleDownloadResume = () => {
    // Mock download functionality
    const link = document.createElement('a');
    link.href = '/assets/resume/chitranjan_resume.pdf';
    link.download = 'chitranjan_resume.pdf';
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
  };
const ExperiencePreview = () => {
  const experiences = [
    {
      id: 1,
      company: 'Libsys Ltd',
      position: 'Senior Software Developer',
      duration: 'July 2022 - Present',
      location: 'Gurugram, Haryana',
      type: 'Full-time',
      description: 'An Angular Developer with expertise in Micro Frontends and Server-Side Rendering (SSR), skilled in building modular, scalable web applications. Experience includes breaking down monolithic apps into independent modules for faster development and implementing Angular Universal for improved SEO, faster load times, and enhanced performance.',
      achievements: [
        'Reduced application load time by 40% through optimization',
        'Lead team of 3 developers on major product from scratch',
        'Developed a reusable component library using Angular, optimized for tree-shaking, resulting in reduced bundle sizes and faster load times across multiple projects.',
        'Enhanced build impact analysis by optimizing the codebase, identifying and eliminating unused code, and ensuring minimal overhead during production builds.'
      ],
      technologies: ['Java', 'Spring Boot', 'Angular', 'AWS', 'Docker'],
      icon: 'Building2'
    },
    {
      id: 2,
      company: 'LeewayHertz: AI Development Company',
      position: 'Software Engineer',
      duration: 'Jun 2021 - July 2022',
      location: 'Remote',
      type: 'Full-time',
      description: 'Developed and maintained multiple client-facing applications. Collaborated with cross-functional teams to deliver high-quality software solutions.',
      achievements: [
        'Built 2+ web applications from concept to deployment',
        'Improved code quality through implementation of testing frameworks',
      ],
      technologies: ['Java', 'Spring', 'Angular', 'Web3', 'Git'],
      icon: 'Rocket'
    }
  ];

  const handleViewFullExperience = () => {
    const experienceElement = document.querySelector('#experience');
    if (experienceElement) {
      experienceElement?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section id='experience' className="py-20 bg-background">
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
            Professional Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            My journey through the tech industry, building expertise in fullstack development
          </p>
          <Button
            variant="outline"
            size="lg"
            onClick={handleViewFullExperience}
            iconName="Clock"
            iconPosition="right"
          >
            View Full Timeline
          </Button>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-border"></div>

          {experiences?.map((experience, index) => (
            <motion.div
              key={experience?.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline Node */}
              <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background z-10"></div>

              {/* Content Card */}
              <div className={`ml-12 md:ml-0 md:w-5/12 ${
                index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
              }`}>
                <div className="bg-card p-6 rounded-xl elevation-subtle hover:elevation-interactive transition-all duration-300 group">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mr-3">
                        <Icon name={experience?.icon} size={20} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                          {experience?.position}
                        </h3>
                        <p className="text-sm text-primary font-medium">
                          {experience?.company}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full">
                      {experience?.type}
                    </span>
                  </div>

                  {/* Duration & Location */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Icon name="Calendar" size={14} className="mr-1" />
                      {experience?.duration}
                    </div>
                    <div className="flex items-center">
                      <Icon name="MapPin" size={14} className="mr-1" />
                      {experience?.location}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-4">
                    {experience?.description}
                  </p>

                  {/* Key Achievements */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-foreground mb-2">Key Achievements:</h4>
                    <ul className="space-y-1">
                      {experience?.achievements?.slice(0, 4)?.map((achievement, idx) => (
                        <li key={idx} className="text-xs text-muted-foreground flex items-start">
                          <Icon name="CheckCircle" size={12} className="text-success mr-2 mt-0.5 flex-shrink-0" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {experience?.technologies?.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Experience Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-8 text-center"
        >
          <h3 className="text-2xl font-semibold text-foreground mb-4">
            Ready for New Challenges
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            With 3+ years of proven experience in fullstack development, I'm excited to bring my expertise to your next project. Let's build something amazing together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="default"
              size="lg"
              iconName="MessageCircle"
              iconPosition="right"
              onClick={handleButtonClick}
            >
              Let's Talk
            </Button>
            <Button
              variant="outline"
              size="lg"
              iconName="Download"
              iconPosition="right"
              onClick={handleDownloadResume}
            >
              Download Resume
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperiencePreview;