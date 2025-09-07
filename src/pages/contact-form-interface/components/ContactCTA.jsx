import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ContactCTA = () => {
  const ctaOptions = [
    {
      icon: 'MessageSquare',
      title: 'Quick Chat',
      description: 'Schedule a 15-minute call to discuss your project',
      action: 'Schedule Call',
      variant: 'default',
      href: 'https://calendly.com/johndeveloper'
    },
    {
      icon: 'Mail',
      title: 'Email Me',
      description: 'Send me a detailed message about your requirements',
      action: 'Send Email',
      variant: 'outline',
      href: 'mailto:john.developer@email.com'
    },
    {
      icon: 'Phone',
      title: 'Call Direct',
      description: 'Prefer to talk? Give me a call during business hours',
      action: 'Call Now',
      variant: 'secondary',
      href: 'tel:+15551234567'
    }
  ];

  const handleCTAClick = (href) => {
    if (href?.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = href;
    }
  };

  return (
    <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 border border-primary/10">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-foreground mb-2">
          Ready to Start Your Project?
        </h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Choose the best way to connect with me. I'm here to help bring your ideas to life with cutting-edge technology and creative solutions.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ctaOptions?.map((option, index) => (
          <div
            key={index}
            className="bg-card rounded-lg p-6 border border-border hover:border-primary/30 transition-all duration-fast hover:elevation-interactive group"
          >
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-fast">
                <Icon 
                  name={option?.icon} 
                  size={28} 
                  className="text-primary"
                />
              </div>
              
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  {option?.title}
                </h4>
                <p className="text-sm text-muted-foreground mb-4">
                  {option?.description}
                </p>
              </div>

              <Button
                variant={option?.variant}
                size="sm"
                onClick={() => handleCTAClick(option?.href)}
                iconName="ExternalLink"
                iconPosition="right"
                fullWidth
              >
                {option?.action}
              </Button>
            </div>
          </div>
        ))}
      </div>
      {/* Additional Info */}
      <div className="mt-8 pt-6 border-t border-border/50">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Shield" size={16} className="text-success" />
            <span>Your information is secure and never shared</span>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Clock" size={16} className="text-primary" />
            <span>Typically responds within 24 hours</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactCTA;