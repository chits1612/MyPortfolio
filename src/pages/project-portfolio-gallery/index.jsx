import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import FilterChips from './components/FilterChips';
import SearchBar from './components/SearchBar';
import ProjectGrid from './components/ProjectGrid';
import ProjectModal from './components/ProjectModal';
import Icon from '../../components/AppIcon';

const ProjectPortfolioGallery = () => {
    useEffect(() => {
      // Smooth scroll to top when component mounts
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Mock project data
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with Spring Boot backend and Angular frontend, featuring real-time inventory management and secure payment processing.",
      fullDescription: `A comprehensive e-commerce platform built to handle high-traffic scenarios with microservices architecture. The system includes user authentication, product catalog management, shopping cart functionality, order processing, and payment integration. Implemented advanced features like real-time inventory updates, recommendation engine, and analytics dashboard for business insights.`,
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
      additionalImages: [
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1556742111-a301076d9d18?w=400&h=300&fit=crop"
      ],
      technologies: ["Java", "Spring Boot", "Angular", "PostgreSQL", "Redis", "Docker", "AWS"],
      year: "2024",
      duration: "6 months",
      status: "Live",
      teamSize: 4,
      role: "Full Stack Developer",
      githubUrl: "https://github.com/developer/ecommerce-platform",
      liveUrl: "https://ecommerce-demo.example.com",
      challenges: [
        "Handling high concurrent user sessions during peak traffic",
        "Implementing real-time inventory synchronization across multiple warehouses",
        "Ensuring PCI DSS compliance for payment processing"
      ],
      solutions: [
        "Implemented Redis caching and database connection pooling",
        "Built event-driven architecture using Apache Kafka",
        "Integrated Stripe API with proper tokenization and encryption"
      ],
      features: [
        "Real-time inventory management",
        "Advanced search and filtering",
        "Secure payment processing",
        "Order tracking system",
        "Admin analytics dashboard",
        "Mobile-responsive design"
      ]
    },
    {
      id: 2,
      title: "Task Management System",
      description: "Enterprise-grade project management tool with real-time collaboration features, built using Spring Boot and Angular with WebSocket integration.",
      fullDescription: `An enterprise task management system designed to streamline project workflows and team collaboration. Features include project creation, task assignment, progress tracking, file sharing, and real-time notifications. The system supports multiple project methodologies including Agile and Waterfall, with customizable workflows and reporting capabilities.`,
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop",
      additionalImages: [
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop"
      ],
      technologies: ["Java", "Spring Boot", "Angular", "WebSocket", "MySQL", "JWT", "Maven"],
      year: "2023",
      duration: "4 months",
      status: "Live",
      teamSize: 3,
      role: "Lead Developer",
      githubUrl: "https://github.com/developer/task-management",
      liveUrl: "https://taskmanager-demo.example.com",
      challenges: [
        "Implementing real-time collaboration without performance degradation",
        "Managing complex user permissions and role-based access",
        "Ensuring data consistency across concurrent operations"
      ],
      solutions: [
        "Utilized WebSocket connections with proper connection pooling",
        "Implemented hierarchical role-based access control (RBAC)",
        "Used optimistic locking and database transactions"
      ],
      features: [
        "Real-time collaboration",
        "Drag-and-drop task boards",
        "File attachment system",
        "Time tracking",
        "Custom reporting",
        "Email notifications"
      ]
    },
    {
      id: 3,
      title: "Banking Dashboard",
      description: "Secure banking application with advanced analytics and transaction management, featuring multi-factor authentication and real-time fraud detection.",
      fullDescription: `A comprehensive banking dashboard providing customers with complete control over their financial accounts. The application includes account management, transaction history, fund transfers, bill payments, and investment tracking. Security features include multi-factor authentication, transaction monitoring, and fraud detection algorithms.`,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      additionalImages: [
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop"
      ],
      technologies: ["Java", "Spring Security", "Angular", "Oracle DB", "JWT", "SSL/TLS"],
      year: "2023",
      duration: "8 months",
      status: "Live",
      teamSize: 6,
      role: "Senior Full Stack Developer",
      githubUrl: "https://github.com/developer/banking-dashboard",
      challenges: [
        "Implementing bank-grade security measures and compliance",
        "Handling large volumes of transaction data efficiently",
        "Ensuring 99.9% uptime for critical financial operations"
      ],
      solutions: [
        "Implemented OAuth 2.0 with JWT and multi-factor authentication",
        "Used database partitioning and indexing strategies",
        "Set up redundant systems with automatic failover"
      ],
      features: [
        "Multi-factor authentication",
        "Real-time transaction monitoring",
        "Fund transfer capabilities",
        "Investment portfolio tracking",
        "Fraud detection alerts",
        "Mobile banking support"
      ]
    },
    {
      id: 4,
      title: "Healthcare Management Portal",
      description: "HIPAA-compliant healthcare management system with patient records, appointment scheduling, and telemedicine integration.",
      fullDescription: `A comprehensive healthcare management portal designed to streamline medical practice operations while maintaining strict HIPAA compliance. The system manages patient records, appointment scheduling, prescription management, and telemedicine consultations. Features include secure messaging, medical history tracking, and integration with laboratory systems.`,
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop",
      additionalImages: [
        "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=300&fit=crop"
      ],
      technologies: ["Java", "Spring Boot", "Angular", "PostgreSQL", "FHIR", "Docker"],
      year: "2024",
      duration: "10 months",
      status: "In Progress",
      teamSize: 5,
      role: "Full Stack Developer",
      githubUrl: "https://github.com/developer/healthcare-portal",
      challenges: [
        "Ensuring HIPAA compliance and data encryption",
        "Integrating with multiple third-party medical systems",
        "Managing complex appointment scheduling logic"
      ],
      solutions: [
        "Implemented end-to-end encryption and audit logging",
        "Built standardized API interfaces using FHIR protocols",
        "Developed flexible scheduling engine with conflict resolution"
      ],
      features: [
        "Patient record management",
        "Appointment scheduling",
        "Telemedicine integration",
        "Prescription management",
        "Lab results integration",
        "Secure messaging system"
      ]
    },
    {
      id: 5,
      title: "Inventory Management System",
      description: "Real-time inventory tracking system with barcode scanning, automated reordering, and comprehensive reporting for retail businesses.",
      fullDescription: `An advanced inventory management system designed for retail and warehouse operations. The system provides real-time stock tracking, automated reorder points, supplier management, and comprehensive analytics. Features include barcode scanning integration, multi-location support, and detailed reporting for inventory optimization.`,
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop",
      additionalImages: [
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop"
      ],
      technologies: ["Java", "Spring Boot", "React", "MongoDB", "Apache Kafka", "Docker"],
      year: "2023",
      duration: "5 months",
      status: "Completed",
      teamSize: 3,
      role: "Backend Developer",
      githubUrl: "https://github.com/developer/inventory-system",
      challenges: [
        "Handling real-time inventory updates across multiple locations",
        "Implementing complex business rules for automated reordering",
        "Ensuring data consistency during high-volume transactions"
      ],
      solutions: [
        "Used event-driven architecture with Apache Kafka",
        "Built configurable rule engine for business logic",
        "Implemented distributed locking mechanisms"
      ],
      features: [
        "Real-time stock tracking",
        "Barcode scanning integration",
        "Automated reorder alerts",
        "Multi-location support",
        "Supplier management",
        "Advanced reporting dashboard"
      ]
    },
    {
      id: 6,
      title: "Learning Management System",
      description: "Educational platform with course management, video streaming, assessments, and progress tracking for online learning institutions.",
      fullDescription: `A comprehensive learning management system built for educational institutions and corporate training programs. The platform supports course creation, content delivery, student assessments, and progress tracking. Features include video streaming, interactive quizzes, discussion forums, and detailed analytics for instructors and administrators.`,
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop",
      additionalImages: [
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop"
      ],
      technologies: ["Java", "Spring Boot", "Angular", "MySQL", "AWS S3", "FFmpeg"],
      year: "2024",
      duration: "7 months",
      status: "Live",
      teamSize: 4,
      role: "Full Stack Developer",
      githubUrl: "https://github.com/developer/lms-platform",
      liveUrl: "https://lms-demo.example.com",
      challenges: [
        "Implementing scalable video streaming and storage",
        "Managing complex course hierarchies and prerequisites",
        "Ensuring smooth user experience across different devices"
      ],
      solutions: [
        "Integrated AWS S3 and CloudFront for video delivery",
        "Built flexible course structure with dependency management",
        "Implemented responsive design with progressive web app features"
      ],
      features: [
        "Course content management",
        "Video streaming platform",
        "Interactive assessments",
        "Discussion forums",
        "Progress tracking",
        "Certificate generation"
      ]
    }
  ];

  // Filter options
  const filters = [
    { label: 'All Projects', value: 'all' },
    { label: 'Java', value: 'java' },
    { label: 'Angular', value: 'angular' },
    { label: 'React', value: 'react' },
    { label: 'Spring Boot', value: 'spring-boot' }
  ];

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Filter and search projects
  const filteredProjects = useMemo(() => {
    let filtered = projects;

    // Apply technology filter
    if (activeFilter !== 'all') {
      filtered = filtered?.filter(project => {
        const techLower = project?.technologies?.map(tech => tech?.toLowerCase());
        switch (activeFilter) {
          case 'java':
            return techLower?.includes('java');
          case 'angular':
            return techLower?.includes('angular');
          case 'react':
            return techLower?.includes('react');
          case 'spring-boot':
            return techLower?.includes('spring boot');
          default:
            return true;
        }
      });
    }

    // Apply search filter
    if (searchTerm) {
      const searchLower = searchTerm?.toLowerCase();
      filtered = filtered?.filter(project =>
        project?.title?.toLowerCase()?.includes(searchLower) ||
        project?.description?.toLowerCase()?.includes(searchLower) ||
        project?.technologies?.some(tech => tech?.toLowerCase()?.includes(searchLower))
      );
    }

    return filtered;
  }, [activeFilter, searchTerm]);

  // Calculate project counts for each filter
  const projectCounts = useMemo(() => {
    const counts = { all: projects?.length };
    
    filters?.forEach(filter => {
      if (filter?.value !== 'all') {
        const count = projects?.filter(project => {
          const techLower = project?.technologies?.map(tech => tech?.toLowerCase());
          switch (filter?.value) {
            case 'java':
              return techLower?.includes('java');
            case 'angular':
              return techLower?.includes('angular');
            case 'react':
              return techLower?.includes('react');
            case 'spring-boot':
              return techLower?.includes('spring boot');
            default:
              return false;
          }
        })?.length;
        counts[filter.value] = count;
      }
    });

    return counts;
  }, []);

  const handleViewDetails = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  return (
    <>
      <Helmet>
        <title>Project Portfolio Gallery - DevPortfolio</title>
        <meta name="description" content="Explore detailed case studies of fullstack development projects showcasing Spring Boot, Angular, and React expertise." />
        <meta name="keywords" content="portfolio, projects, Spring Boot, Angular, React, fullstack developer" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          {/* Hero Section */}
          <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background to-muted/30">
            <div className="max-w-7xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
                  <Icon name="Briefcase" size={16} className="mr-2" />
                  Portfolio Showcase
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  Project Portfolio
                  <span className="block text-primary">Gallery</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                  Explore detailed case studies of my fullstack development projects, showcasing 3 years of experience in Spring Boot, Angular, and modern web technologies.
                </p>
                <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <Icon name="Code" size={16} />
                    <span>{projects?.length} Projects</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Calendar" size={16} />
                    <span>2023 - 2024</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Users" size={16} />
                    <span>Team & Solo Work</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Projects Section */}
          <section className="py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {/* Search Bar */}
                <SearchBar
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                  placeholder="Search projects by name, description, or technology..."
                />

                {/* Filter Chips */}
                <FilterChips
                  filters={filters}
                  activeFilter={activeFilter}
                  onFilterChange={setActiveFilter}
                  projectCounts={projectCounts}
                />

                {/* Results Summary */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-4">
                    <h2 className="text-2xl font-semibold text-foreground">
                      {searchTerm ? 'Search Results' : 'All Projects'}
                    </h2>
                    <span className="text-muted-foreground">
                      ({filteredProjects?.length} {filteredProjects?.length === 1 ? 'project' : 'projects'})
                    </span>
                  </div>
                  
                  {(searchTerm || activeFilter !== 'all') && (
                    <button
                      onClick={() => {
                        setSearchTerm('');
                        setActiveFilter('all');
                      }}
                      className="text-sm text-primary hover:text-primary/80 transition-colors duration-fast"
                    >
                      Clear filters
                    </button>
                  )}
                </div>

                {/* Project Grid */}
                <ProjectGrid
                  projects={filteredProjects}
                  onViewDetails={handleViewDetails}
                  isLoading={isLoading}
                />
              </motion.div>
            </div>
          </section>
        </main>

        {/* Project Modal */}
        <ProjectModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </>
  );
};

export default ProjectPortfolioGallery;