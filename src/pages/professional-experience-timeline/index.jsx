import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ExperienceCard from './components/ExperienceCard';
import TimelineNode from './components/TimelineNode';
import TimelineLine from './components/TimelineLine';
import ProgressIndicator from './components/ProgressIndicator';
import CareerStats from './components/CareerStats';
import Icon from '../../components/AppIcon';

const ProfessionalExperienceTimeline = () => {
  const [visibleCards, setVisibleCards] = useState(new Set());
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeExperience, setActiveExperience] = useState(0);

  const experiences = [
    {
      id: 1,
      position: "Senior Full Stack Developer",
      company: "TechCorp Solutions",
      location: "San Francisco, CA",
      duration: "Jan 2023 - Present",
      type: "Full-time",
      companyLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=center",
      summary: `Leading development of enterprise-level web applications using Spring Boot and Angular. Architecting scalable microservices and implementing modern DevOps practices to improve deployment efficiency by 40%.`,
      technologies: ["Java", "Spring Boot", "Angular", "TypeScript", "PostgreSQL", "Docker", "AWS", "Jenkins"],
      achievements: [
        "Architected and developed 3 major enterprise applications serving 10,000+ users",
        "Reduced application load time by 60% through performance optimization",
        "Led a team of 4 developers and mentored 2 junior developers",
        "Implemented CI/CD pipeline reducing deployment time from 2 hours to 15 minutes",
        "Designed RESTful APIs handling 1M+ requests per day",
        "Established coding standards and best practices across the development team"
      ],
      metrics: [
        { label: "Team Size", value: "5" },
        { label: "Projects Led", value: "3" },
        { label: "Performance Gain", value: "60%" },
        { label: "User Base", value: "10K+" }
      ]
    },
    {
      id: 2,
      position: "Full Stack Developer",
      company: "InnovateTech Inc",
      location: "Austin, TX",
      duration: "Mar 2022 - Dec 2022",
      type: "Full-time",
      companyLogo: "https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=100&h=100&fit=crop&crop=center",
      summary: `Developed and maintained multiple client-facing applications using Java and Angular. Collaborated with cross-functional teams to deliver high-quality software solutions within tight deadlines.`,
      technologies: ["Java", "Spring Framework", "Angular", "MySQL", "Git", "JIRA", "REST APIs"],
      achievements: [
        "Developed 5 client applications with 99.9% uptime",
        "Integrated third-party payment systems increasing revenue by 25%",
        "Optimized database queries reducing response time by 45%",
        "Collaborated with UX team to improve user experience metrics",
        "Implemented automated testing increasing code coverage to 85%",
        "Participated in agile ceremonies and sprint planning"
      ],
      metrics: [
        { label: "Applications", value: "5" },
        { label: "Uptime", value: "99.9%" },
        { label: "Revenue Impact", value: "25%" },
        { label: "Code Coverage", value: "85%" }
      ]
    },
    {
      id: 3,
      position: "Junior Full Stack Developer",
      company: "StartupHub Technologies",
      location: "Denver, CO",
      duration: "Jun 2021 - Feb 2022",
      type: "Full-time",
      companyLogo: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=100&h=100&fit=crop&crop=center",
      summary: `Started my professional journey developing web applications using Java and Angular. Gained hands-on experience in full-stack development while contributing to various startup projects.`,
      technologies: ["Java", "Spring Boot", "Angular", "MongoDB", "HTML5", "CSS3", "JavaScript"],
      achievements: [
        "Built 3 web applications from concept to deployment",
        "Learned and implemented modern development practices",
        "Contributed to open-source projects and internal tools",
        "Participated in code reviews and knowledge sharing sessions",
        "Assisted in database design and optimization",
        "Gained experience in agile development methodologies"
      ],
      metrics: [
        { label: "Projects Built", value: "3" },
        { label: "Technologies", value: "7+" },
        { label: "Code Reviews", value: "50+" },
        { label: "Learning Hours", value: "200+" }
      ]
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement?.scrollHeight - window.innerHeight;
      const scrollPercent = scrollTop / docHeight;
      setScrollProgress(Math.min(scrollPercent * 1.5, 1));

      // Check which cards are visible
      const cards = document.querySelectorAll('[data-experience-card]');
      const newVisibleCards = new Set();
      
      cards?.forEach((card, index) => {
        const rect = card?.getBoundingClientRect();
        const isVisible = rect?.top < window.innerHeight * 0.8 && rect?.bottom > 0;
        
        if (isVisible) {
          newVisibleCards?.add(index);
          setActiveExperience(index);
        }
      });
      
      setVisibleCards(newVisibleCards);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <>
      <Helmet>
        <title>Professional Experience Timeline - DevPortfolio</title>
        <meta name="description" content="Explore my 3-year journey as a Full Stack Java and Angular developer through an interactive timeline showcasing career progression, achievements, and technical growth." />
        <meta name="keywords" content="professional experience, career timeline, full stack developer, Java developer, Angular developer, software engineer" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          {/* Hero Section */}
          <section className="py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={headerVariants}>
                  <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                    Professional
                    <span className="text-primary block md:inline md:ml-3">Experience</span>
                  </h1>
                  <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                    A journey through 3 years of full-stack development, showcasing growth, 
                    achievements, and the evolution of my technical expertise in Java and Angular.
                  </p>
                </motion.div>

                <motion.div
                  variants={headerVariants}
                  className="flex items-center justify-center gap-6 text-sm text-muted-foreground mb-12"
                >
                  <div className="flex items-center gap-2">
                    <Icon name="Calendar" size={16} />
                    <span>2021 - Present</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="MapPin" size={16} />
                    <span>United States</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="TrendingUp" size={16} />
                    <span>3+ Years Growth</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* Career Stats */}
          <section className="px-4 sm:px-6 lg:px-8 mb-16">
            <div className="max-w-4xl mx-auto">
              <CareerStats isVisible={visibleCards?.size > 0} />
            </div>
          </section>

          {/* Timeline Section */}
          <section className="px-4 sm:px-6 lg:px-8 pb-16">
            <div className="max-w-4xl mx-auto">
              <div className="relative">
                {/* Timeline Line */}
                <TimelineLine progress={scrollProgress} />

                {/* Progress Indicator */}
                <ProgressIndicator 
                  currentStep={activeExperience + 1} 
                  totalSteps={experiences?.length} 
                />

                {/* Experience Cards */}
                <div className="space-y-16">
                  {experiences?.map((experience, index) => {
                    const position = index % 2 === 0 ? 'left' : 'right';
                    const isVisible = visibleCards?.has(index);
                    const isCompleted = activeExperience > index;
                    const isActive = activeExperience === index;

                    return (
                      <div 
                        key={experience?.id} 
                        className="relative"
                        data-experience-card
                      >
                        {/* Timeline Node */}
                        <TimelineNode 
                          isActive={isActive}
                          isCompleted={isCompleted}
                          position={position}
                        />
                        {/* Experience Card */}
                        <div className={`md:w-1/2 ${
                          position === 'right' ? 'md:ml-auto' : ''
                        }`}>
                          <ExperienceCard
                            experience={experience}
                            position={position}
                            index={index}
                            isVisible={isVisible}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Timeline End */}
                <div className="relative mt-16 text-center">
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-primary rounded-full border-4 border-background elevation-interactive">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Icon name="Star" size={12} color="white" />
                    </div>
                  </div>
                  <div className="pt-12">
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      The Journey Continues
                    </h3>
                    <p className="text-muted-foreground">
                      Always learning, always growing, always building amazing things.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Ready to Work Together?
                </h2>
                <p className="text-xl text-muted-foreground mb-8">
                  Let's discuss how my experience can contribute to your next project.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.a
                    href="#contact"
                    className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground 
                      font-medium rounded-lg hover:bg-primary/90 transition-colors duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon name="Mail" size={20} className="mr-2" />
                    Get In Touch
                  </motion.a>
                  <motion.a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-6 py-3 border border-border 
                      text-foreground font-medium rounded-lg hover:bg-muted transition-colors duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon name="Download" size={20} className="mr-2" />
                    Download Resume
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default ProfessionalExperienceTimeline;