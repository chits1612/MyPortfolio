import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AboutSection = () => {
  const stats = [
    { label: 'Years Experience', value: 3, suffix: '+', icon: 'Calendar' },
    { label: 'Projects Completed', value: 25, suffix: '+', icon: 'FolderOpen' },
    { label: 'NPM Library Developed', value: 3, suffix: '+', icon: 'Library' },
    { label: 'Code Commits', value: 1200, suffix: '+', icon: 'GitCommit' }
  ];

  const highlights = [
     {
      icon: 'Monitor',
      title: 'Frontend Mastery',
      description: 'Expert in Angular, TypeScript, and modern responsive web design'
    },
    {
      icon: 'Server',
      title: 'Backend Intermediate',
      description: 'Intermediate in Spring Boot, RESTful APIs, and microservices architecture'
    },
   
    {
      icon: 'Database',
      title: 'Database Design',
      description: 'Experienced with MySQL, PostgreSQL, and MongoDB for optimal data solutions'
    },
    {
      icon: 'Cloud',
      title: 'Cloud Integration',
      description: 'Skilled in AWS services, Docker containerization, and CI/CD pipelines'
    }
  ];

  const handleDownloadResume = () => {
    // Mock resume download
    const link = document.createElement('a');
    link.href = '/assets/resume/chitranjan_resume.pdf';
    link.download = 'chitranjan_resume.pdf';
    link?.click();
  };

  return (
    <section id="about" className="py-20 bg-surface">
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
            About Me
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            I'm a passionate fullstack developer who loves creating efficient, scalable solutions that make a real impact on businesses and users alike.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Crafting Digital Solutions with Precision
            </h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                With over 3+ years of hands-on experience in fullstack development, I specialize in building robust web applications using Spring Boot for backend services and Angular for dynamic frontend experiences.
              </p>
              <p>
                My journey began with a Computer Science degree, and I've since worked with startups and established companies, delivering solutions that drive business growth and enhance user experiences.
              </p>
              <p>
                I'm passionate about clean code, scalable architecture, and staying current with the latest technologies. When I'm not coding, you'll find me contributing to open-source projects.
              </p>
            </div>
            
            <div className="mt-8">
              <Button
                variant="default"
                size="lg"
                onClick={handleDownloadResume}
                iconName="Download"
                iconPosition="right"
              >
                Download Resume
              </Button>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {stats?.map((stat, index) => (
              <motion.div
                key={stat?.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card p-6 rounded-xl elevation-subtle hover:elevation-interactive transition-all duration-300 text-center group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <Icon name={stat?.icon} size={24} className="text-primary" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">
                  {stat?.value}{stat?.suffix}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat?.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {highlights?.map((highlight, index) => (
            <motion.div
              key={highlight?.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card p-6 rounded-xl elevation-subtle hover:elevation-interactive transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <Icon name={highlight?.icon} size={24} className="text-primary" />
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">
                {highlight?.title}
              </h4>
              <p className="text-sm text-muted-foreground">
                {highlight?.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;