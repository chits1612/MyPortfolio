import React from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProjectsPreview = () => {
  const featuredProjects = [
    {
      id: 1,
      title: 'Smart Finance Management',
      description: 'Smart Finance Management is a modern, full-stack web application designed to help users efficiently track, analyze, and manage their personal or business finances. It offers real-time insights, intuitive dashboards, and smart budgeting tools to promote better financial decision-making.',
      image: 'assets/images/smart-finance.png',
      technologies: ['Express', 'Node js', 'Angular', 'Chart.js'],
      category: 'Analytics Platform',
      status: 'Completed',
      demoUrl: 'https://expense-tracker-application-3i323636t.vercel.app',
      githubUrl: 'https://github.com/chits1612/Expense-Tracker-Application'
    },
    {
      id: 2,
      title: 'PortFolioX',
      description: 'PortFolioX is a web application designed to help users track their investment portfolios. It is built with a Spring Boot backend and a React frontend, providing a seamless and efficient user experience. This project uses a monorepo structure.',
      image: 'assets/images/portfoliox.png',
      technologies: ['Spring Boot', 'React js', 'Node.js', 'MySQL'],
      category: 'Web Application',
      status: 'Completed',
      demoUrl: 'https://port-folio-x-frontend.vercel.app/',
      githubUrl: 'https://github.com/chits1612/PortFolioX-Backend'
    },
    {
      id: 3,
      title: 'SVG Icon Library',
      description: 'Custom SVG Icon Library – Open-Source Angular Component Library Designed and developed a reusable SVG-based icon library inspired by Material Icons, optimized for any Node Projects.',
      image: 'assets/images/svg-library.png',
      technologies: ['Node.js', 'Typescript'],
      category: 'Enterprise Software',
      status: 'Completed',
      demoUrl: 'https://www.npmjs.com/package/ng-chits-icons',
      githubUrl: 'https://github.com/chits1612/svg-icon-library-starter'
    },

  ];

  const handleViewAllProjects = () => {
    const projectsElement = document.querySelector('#projects');
    if (projectsElement) {
      projectsElement?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section className="py-20 bg-surface">
      <div id='projects' className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            A showcase of my recent work demonstrating fullstack development expertise and problem-solving skills
          </p>
          <Button
            variant="outline"
            size="lg"
            onClick={handleViewAllProjects}
            iconName="FolderOpen"
            iconPosition="right"
          >
            View All Projects
          </Button>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredProjects?.map((project, index) => (
            <motion.div
              key={project?.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-card rounded-xl overflow-hidden elevation-subtle hover:elevation-interactive transition-all duration-300 group"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden h-48">
                <Image
                  src={project?.image}
                  alt={project?.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${project?.status === 'Completed'
                      ? 'bg-success text-success-foreground' : 'bg-warning text-warning-foreground'
                    }`}>
                    {project?.status}
                  </span>
                </div>

                {/* Overlay Actions */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex gap-3">
                    <a
                      href={project?.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors duration-200"
                    >
                      <Icon name="ExternalLink" size={16} />
                    </a>
                    <a
                      href={project?.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-card rounded-full flex items-center justify-center text-foreground hover:bg-muted transition-colors duration-200"
                    >
                      <Icon name="Github" size={16} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                    {project?.category}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {project?.title}
                </h3>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {project?.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project?.technologies?.slice(0, 3)?.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                  {project?.technologies?.length > 3 && (
                    <span className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-md">
                      +{project?.technologies?.length - 3} more
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    iconName="Eye"
                    iconPosition="left"
                   onClick={() => project?.demoUrl && window.open(project.demoUrl, "_blank")}
                  >
                    View Demo
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Github"
                    className="px-3"
                   onClick={() => project?.githubUrl && window.open(project.githubUrl, "_blank")}

                  >
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { label: 'Projects Completed', value: '25+', icon: 'CheckCircle' },
            { label: 'Technologies Used', value: '15+', icon: 'Code' },
            { label: 'Improved system performance', value: '25%', icon: 'Star' },
            { label: 'Code Quality', value: 'A+', icon: 'Award' }
          ]?.map((stat, index) => (
            <motion.div
              key={stat?.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Icon name={stat?.icon} size={24} className="text-primary" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">
                {stat?.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat?.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsPreview;