import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CertificationBadges = () => {
  const certifications = [
    {
      id: 1,
      name: "Oracle Certified Professional Java SE 11",
      issuer: "Oracle",
      date: "2023",
      badge: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
      verified: true,
      credentialId: "OCP-JAVA-2023-001"
    },
    {
      id: 2,
      name: "Spring Professional Certification",
      issuer: "VMware",
      date: "2023",
      badge: "https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
      verified: true,
      credentialId: "SPRING-PRO-2023-002"
    },
    {
      id: 3,
      name: "Angular Certified Developer",
      issuer: "Google",
      date: "2022",
      badge: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
      verified: true,
      credentialId: "ANG-DEV-2022-003"
    },
    {
      id: 4,
      name: "AWS Certified Developer Associate",
      issuer: "Amazon Web Services",
      date: "2024",
      badge: "https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
      verified: true,
      credentialId: "AWS-DEV-2024-004"
    },
    {
      id: 5,
      name: "MySQL Database Administrator",
      issuer: "Oracle",
      date: "2022",
      badge: "https://images.pexels.com/photos/1181316/pexels-photo-1181316.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
      verified: true,
      credentialId: "MYSQL-DBA-2022-005"
    },
    {
      id: 6,
      name: "Scrum Master Certified",
      issuer: "Scrum Alliance",
      date: "2023",
      badge: "https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
      verified: true,
      credentialId: "CSM-2023-006"
    }
  ];

  return (
    <div className="bg-card rounded-lg p-6 elevation-subtle">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-card-foreground flex items-center space-x-2">
          <Icon name="Award" size={20} className="text-accent" />
          <span>Professional Certifications</span>
        </h3>
        <span className="text-sm text-muted-foreground">{certifications?.length} earned</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {certifications?.map((cert, index) => (
          <div 
            key={cert?.id}
            className="group bg-surface rounded-lg p-4 border border-border hover:border-primary/50 transition-all duration-normal animate-fade-in hover:elevation-interactive"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted">
                  <Image 
                    src={cert?.badge} 
                    alt={`${cert?.name} certification badge`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <h4 className="font-medium text-sm text-card-foreground line-clamp-2 group-hover:text-primary transition-colors duration-fast">
                    {cert?.name}
                  </h4>
                  {cert?.verified && (
                    <Icon name="CheckCircle" size={16} className="text-success flex-shrink-0 ml-2" />
                  )}
                </div>
                
                <div className="mt-1 space-y-1">
                  <p className="text-xs text-muted-foreground">{cert?.issuer}</p>
                  <p className="text-xs text-muted-foreground">Earned {cert?.date}</p>
                </div>
                
                <div className="mt-3 pt-3 border-t border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-mono">
                      ID: {cert?.credentialId}
                    </span>
                    <button className="text-xs text-primary hover:text-primary/80 transition-colors duration-fast">
                      Verify
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={16} className="text-success" />
            <span>All certifications verified</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Calendar" size={16} className="text-primary" />
            <span>Updated {new Date()?.getFullYear()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificationBadges;