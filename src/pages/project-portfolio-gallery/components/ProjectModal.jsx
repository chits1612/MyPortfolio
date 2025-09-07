import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProjectModal = ({ project, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
            className="fixed inset-4 md:inset-8 lg:inset-16 bg-background rounded-xl z-50 overflow-hidden elevation-interactive"
          >
            <div className="h-full flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div className="flex items-center space-x-4">
                  <h2 className="text-2xl font-bold text-foreground">{project?.title}</h2>
                  {project?.status && (
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                      project?.status === 'Live' ?'bg-success text-success-foreground' 
                        : project?.status === 'In Progress' ?'bg-warning text-warning-foreground' :'bg-muted text-muted-foreground'
                    }`}>
                      {project?.status}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center space-x-2">
                  {project?.githubUrl && (
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Github"
                      iconPosition="left"
                      onClick={() => window.open(project?.githubUrl, '_blank')}
                    >
                      GitHub
                    </Button>
                  )}
                  {project?.liveUrl && (
                    <Button
                      variant="default"
                      size="sm"
                      iconName="ExternalLink"
                      iconPosition="left"
                      onClick={() => window.open(project?.liveUrl, '_blank')}
                    >
                      Live Demo
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    iconName="X"
                    onClick={onClose}
                    className="ml-2"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto">
                <div className="p-6 space-y-8">
                  {/* Project Images */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <Image
                        src={project?.image}
                        alt={`${project?.title} main screenshot`}
                        className="w-full h-64 object-cover rounded-lg"
                      />
                      {project?.additionalImages && project?.additionalImages?.length > 0 && (
                        <div className="grid grid-cols-2 gap-2">
                          {project?.additionalImages?.slice(0, 2)?.map((img, index) => (
                            <Image
                              key={index}
                              src={img}
                              alt={`${project?.title} screenshot ${index + 2}`}
                              className="w-full h-24 object-cover rounded-md"
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Project Info */}
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-3">Project Overview</h3>
                        <p className="text-muted-foreground leading-relaxed">{project?.fullDescription}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-medium text-foreground mb-2">Duration</h4>
                          <p className="text-sm text-muted-foreground">{project?.duration}</p>
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground mb-2">Year</h4>
                          <p className="text-sm text-muted-foreground">{project?.year}</p>
                        </div>
                        {project?.teamSize && (
                          <>
                            <div>
                              <h4 className="font-medium text-foreground mb-2">Team Size</h4>
                              <p className="text-sm text-muted-foreground">{project?.teamSize} members</p>
                            </div>
                            <div>
                              <h4 className="font-medium text-foreground mb-2">Role</h4>
                              <p className="text-sm text-muted-foreground">{project?.role}</p>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4">Technologies Used</h3>
                    <div className="flex flex-wrap gap-3">
                      {project?.technologies?.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-2 bg-muted text-muted-foreground rounded-lg font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Challenges & Solutions */}
                  {project?.challenges && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                          <Icon name="AlertTriangle" size={20} className="mr-2 text-warning" />
                          Key Challenges
                        </h3>
                        <ul className="space-y-3">
                          {project?.challenges?.map((challenge, index) => (
                            <li key={index} className="flex items-start space-x-3">
                              <div className="w-2 h-2 bg-warning rounded-full mt-2 flex-shrink-0" />
                              <p className="text-muted-foreground">{challenge}</p>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                          <Icon name="CheckCircle" size={20} className="mr-2 text-success" />
                          Solutions Implemented
                        </h3>
                        <ul className="space-y-3">
                          {project?.solutions?.map((solution, index) => (
                            <li key={index} className="flex items-start space-x-3">
                              <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0" />
                              <p className="text-muted-foreground">{solution}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Key Features */}
                  {project?.features && (
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-4">Key Features</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {project?.features?.map((feature, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                            <Icon name="Star" size={16} className="text-primary flex-shrink-0" />
                            <span className="text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;