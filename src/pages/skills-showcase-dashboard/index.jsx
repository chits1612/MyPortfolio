import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import SkillCategory from './components/SkillCategory';
import SkillCard from './components/SkillCard';
import SkillsOverview from './components/SkillsOverview';
import SkillsMatrix from './components/SkillsMatrix';
import CertificationBadges from './components/CertificationBadges';

const SkillsShowcaseDashboard = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'matrix'

  const skillCategories = [
    { id: 'all', name: 'All Skills', icon: 'Grid3X3', count: 15 },
    { id: 'frontend', name: 'Frontend', icon: 'Monitor', count: 5 },
    { id: 'backend', name: 'Backend', icon: 'Server', count: 6 },
    { id: 'database', name: 'Database', icon: 'Database', count: 3 },
    { id: 'tools', name: 'Tools', icon: 'Wrench', count: 4 }
  ];

  const skills = [
    {
      id: 1,
      name: "Angular",
      category: "frontend",
      icon: "Triangle",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angularjs/angularjs-original.svg",
      proficiency: 92,
      experience: 3,
      description: "Expert in Angular framework with deep knowledge of components, services, routing, and state management.",
      projects: ["E-commerce Platform", "Admin Dashboard", "Customer Portal"],
      certifications: ["Angular Certified Developer - Google"]
    },
    {
      id: 2,
      name: "Java",
      category: "backend",
      icon: "Coffee",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
      proficiency: 95,
      experience: 3,
      description: "Advanced Java developer with expertise in Spring Boot, microservices, and enterprise applications.",
      projects: ["Banking System", "Inventory Management", "Payment Gateway"],
      certifications: ["Oracle Certified Professional Java SE 11"]
    },
    {
      id: 3,
      name: "Spring Boot",
      category: "backend",
      icon: "Leaf",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg",
      proficiency: 90,
      experience: 3,
      description: "Proficient in building scalable REST APIs and microservices using Spring Boot framework.",
      projects: ["User Management API", "Order Processing Service", "Notification System"],
      certifications: ["Spring Professional Certification - VMware"]
    },
    {
      id: 4,
      name: "TypeScript",
      category: "frontend",
      icon: "FileType",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
      proficiency: 88,
      experience: 2.5,
      description: "Strong TypeScript skills for building type-safe, maintainable frontend applications.",
      projects: ["Angular Applications", "React Components", "Node.js APIs"],
      certifications: []
    },
    {
      id: 5,
      name: "MySQL",
      category: "database",
      icon: "Database",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
      proficiency: 85,
      experience: 3,
      description: "Experienced in database design, optimization, and complex query development.",
      projects: ["E-commerce Database", "User Analytics", "Reporting System"],
      certifications: ["MySQL Database Administrator - Oracle"]
    },
    {
      id: 6,
      name: "React",
      category: "frontend",
      icon: "Atom",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      proficiency: 82,
      experience: 2,
      description: "Solid React development skills with hooks, context, and modern patterns.",
      projects: ["Portfolio Website", "Task Management App", "Dashboard UI"],
      certifications: []
    },
    {
      id: 7,
      name: "REST APIs",
      category: "backend",
      icon: "Globe",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
      proficiency: 93,
      experience: 3,
      description: "Expert in designing and implementing RESTful web services with proper HTTP methods and status codes.",
      projects: ["Payment API", "User Authentication", "Data Sync Service"],
      certifications: []
    },
    {
      id: 8,
      name: "PostgreSQL",
      category: "database",
      icon: "Database",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
      proficiency: 78,
      experience: 2,
      description: "Proficient in PostgreSQL for complex data operations and performance optimization.",
      projects: ["Analytics Platform", "Content Management", "Audit System"],
      certifications: []
    },
    {
      id: 9,
      name: "Git",
      category: "tools",
      icon: "GitBranch",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
      proficiency: 90,
      experience: 3,
      description: "Advanced Git workflows, branching strategies, and collaborative development practices.",
      projects: ["All Projects", "Team Collaboration", "Code Reviews"],
      certifications: []
    },
    {
      id: 10,
      name: "Docker",
      category: "tools",
      icon: "Container",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
      proficiency: 75,
      experience: 1.5,
      description: "Container orchestration and deployment using Docker for development and production environments.",
      projects: ["Microservices Deployment", "Development Environment", "CI/CD Pipeline"],
      certifications: []
    },
    {
      id: 11,
      name: "HTML5",
      category: "frontend",
      icon: "Code",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
      proficiency: 95,
      experience: 3,
      description: "Expert in semantic HTML5, accessibility standards, and modern web development practices.",
      projects: ["All Frontend Projects", "Landing Pages", "Web Applications"],
      certifications: []
    },
    {
      id: 12,
      name: "CSS3",
      category: "frontend",
      icon: "Palette",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
      proficiency: 90,
      experience: 3,
      description: "Advanced CSS3 with Flexbox, Grid, animations, and responsive design principles.",
      projects: ["UI Components", "Responsive Layouts", "Animation Effects"],
      certifications: []
    },
    {
      id: 13,
      name: "MongoDB",
      category: "database",
      icon: "Database",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
      proficiency: 70,
      experience: 1,
      description: "NoSQL database operations, aggregation pipelines, and document-based data modeling.",
      projects: ["Content Management", "User Profiles", "Log Storage"],
      certifications: []
    },
    {
      id: 14,
      name: "AWS",
      category: "tools",
      icon: "Cloud",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
      proficiency: 72,
      experience: 1.5,
      description: "Cloud services deployment, EC2, S3, RDS, and serverless architecture implementation.",
      projects: ["Application Hosting", "File Storage", "Database Services"],
      certifications: ["AWS Certified Developer Associate"]
    },
    {
      id: 15,
      name: "Jenkins",
      category: "tools",
      icon: "Settings",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jenkins/jenkins-original.svg",
      proficiency: 68,
      experience: 1,
      description: "CI/CD pipeline setup, automated testing, and deployment automation.",
      projects: ["Build Automation", "Testing Pipeline", "Deployment Scripts"],
      certifications: []
    }
  ];

  const filteredSkills = skills?.filter(skill => {
    const matchesCategory = activeCategory === 'all' || skill?.category === activeCategory;
    const matchesSearch = skill?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         skill?.description?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Skills Showcase Dashboard - DevPortfolio</title>
        <meta name="description" content="Comprehensive technical skills dashboard showcasing fullstack development expertise in Java, Angular, Spring Boot, and modern web technologies." />
        <meta name="keywords" content="skills, technical expertise, Java, Angular, Spring Boot, fullstack developer, web development" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center animate-fade-in">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                  Technical Skills Dashboard
                </h1>
                <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                  Comprehensive overview of my technical expertise, proficiency levels, and professional certifications 
                  gained through 3+ years of fullstack development experience.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                  <Button
                    variant="default"
                    iconName="Download"
                    iconPosition="left"
                    onClick={() => window.open('/resume.pdf', '_blank')}
                  >
                    Download Resume
                  </Button>
                  <Button
                    variant="outline"
                    iconName="ExternalLink"
                    iconPosition="right"
                    onClick={() => window.open('https://github.com', '_blank')}
                  >
                    View GitHub
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Skills Overview */}
          <section className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SkillsOverview skills={skills} />
            </div>
          </section>

          {/* Skills Dashboard */}
          <section className="py-16 bg-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Dashboard Header */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
                <div className="mb-6 lg:mb-0">
                  <h2 className="text-3xl font-bold text-foreground mb-2">Skills Breakdown</h2>
                  <p className="text-muted-foreground">
                    Detailed view of technical competencies organized by category and proficiency level.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                  {/* Search */}
                  <div className="relative">
                    <Icon name="Search" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search skills..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e?.target?.value)}
                      className="pl-10 pr-4 py-2 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent w-full sm:w-64"
                    />
                  </div>
                  
                  {/* View Mode Toggle */}
                  <div className="flex bg-muted rounded-lg p-1">
                    <button
                      onClick={() => setViewMode('cards')}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-fast ${
                        viewMode === 'cards' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Icon name="LayoutGrid" size={16} />
                      <span>Cards</span>
                    </button>
                    <button
                      onClick={() => setViewMode('matrix')}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-fast ${
                        viewMode === 'matrix' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Icon name="Grid3X3" size={16} />
                      <span>Matrix</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Category Filters */}
              <div className="flex flex-wrap gap-3 mb-8">
                {skillCategories?.map((category) => (
                  <SkillCategory
                    key={category?.id}
                    category={category}
                    isActive={activeCategory === category?.id}
                    onClick={setActiveCategory}
                  />
                ))}
              </div>

              {/* Skills Display */}
              {viewMode === 'cards' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredSkills?.map((skill, index) => (
                    <SkillCard key={skill?.id} skill={skill} index={index} />
                  ))}
                </div>
              ) : (
                <SkillsMatrix skills={filteredSkills} />
              )}

              {filteredSkills?.length === 0 && (
                <div className="text-center py-16">
                  <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No skills found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search terms or category filters.
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Certifications Section */}
          <section className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <CertificationBadges />
            </div>
          </section>

          {/* Call to Action */}
          <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="animate-fade-in">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Ready to Collaborate?
                </h2>
                <p className="text-xl text-muted-foreground mb-8">
                  Let's discuss how my technical expertise can contribute to your next project.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                  <Button
                    variant="default"
                    size="lg"
                    iconName="MessageCircle"
                    iconPosition="left"
                    onClick={() => {
                      const contactElement = document.querySelector('#contact');
                      if (contactElement) {
                        contactElement?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    Start Conversation
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    iconName="FolderOpen"
                    iconPosition="left"
                    onClick={() => {
                      const projectsElement = document.querySelector('#projects');
                      if (projectsElement) {
                        projectsElement?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    View Projects
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-card border-t border-border py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-2 mb-4 md:mb-0">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-semibold text-sm">DP</span>
                </div>
                <span className="text-lg font-semibold text-card-foreground">DevPortfolio</span>
              </div>
              <div className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} DevPortfolio. All rights reserved.
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default SkillsShowcaseDashboard;