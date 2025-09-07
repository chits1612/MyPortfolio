import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContactInfo = () => {
  const contactDetails = [
    {
      icon: "Mail",
      label: "Email",
      value: "john.developer@email.com",
      href: "mailto:john.developer@email.com"
    },
    {
      icon: "Phone",
      label: "Phone",
      value: "+1 (555) 123-4567",
      href: "tel:+15551234567"
    },
    {
      icon: "MapPin",
      label: "Location",
      value: "San Francisco, CA",
      href: null
    },
    {
      icon: "Calendar",
      label: "Availability",
      value: "Available for new opportunities",
      href: null
    }
  ];

  const socialLinks = [
    {
      icon: "Github",
      label: "GitHub",
      href: "https://github.com/johndeveloper",
      color: "text-gray-700 hover:text-gray-900"
    },
    {
      icon: "Linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com/in/johndeveloper",
      color: "text-blue-600 hover:text-blue-700"
    },
    {
      icon: "Twitter",
      label: "Twitter",
      href: "https://twitter.com/johndeveloper",
      color: "text-blue-400 hover:text-blue-500"
    },
    {
      icon: "Globe",
      label: "Portfolio",
      href: "https://johndeveloper.dev",
      color: "text-primary hover:text-primary/80"
    }
  ];

  const handleDownloadResume = () => {
    // Mock download functionality
    const link = document.createElement('a');
    link.href = '/assets/resume/chitranjan_resume.pdf';
    link.download = 'chitranjan_resume.pdf';
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h3 className="text-2xl font-semibold text-foreground mb-2">
          Let's Connect
        </h3>
        <p className="text-muted-foreground">
          Ready to discuss your next project? I'm always excited to collaborate on innovative solutions.
        </p>
      </div>
      {/* Contact Details */}
      <div className="space-y-4">
        {contactDetails?.map((detail, index) => (
          <div key={index} className="flex items-start space-x-3 group">
            <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-fast">
              <Icon 
                name={detail?.icon} 
                size={18} 
                className="text-primary"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">
                {detail?.label}
              </p>
              {detail?.href ? (
                <a
                  href={detail?.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors duration-fast"
                >
                  {detail?.value}
                </a>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {detail?.value}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
      {/* Social Links */}
      <div>
        <h4 className="text-lg font-medium text-foreground mb-4">
          Follow Me
        </h4>
        <div className="flex space-x-4">
          {socialLinks?.map((social, index) => (
            <a
              key={index}
              href={social?.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-10 h-10 rounded-lg border border-border flex items-center justify-center transition-all duration-fast hover:border-primary/50 hover:bg-primary/5 ${social?.color}`}
              aria-label={`Visit ${social?.label} profile`}
            >
              <Icon name={social?.icon} size={18} />
            </a>
          ))}
        </div>
      </div>
      {/* Download Resume */}
      <div className="p-6 bg-muted/50 rounded-lg border border-border">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-lg font-medium text-foreground mb-1">
              Resume
            </h4>
            <p className="text-sm text-muted-foreground">
              Download my latest resume
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownloadResume}
            iconName="Download"
            iconPosition="left"
            className="flex-shrink-0"
          >
            Download
          </Button>
        </div>
      </div>
      {/* Response Time */}
      <div className="p-4 bg-success/10 rounded-lg border border-success/20">
        <div className="flex items-center space-x-2">
          <Icon name="Clock" size={16} className="text-success" />
          <p className="text-sm text-success font-medium">
            Typically responds within 24 hours
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;