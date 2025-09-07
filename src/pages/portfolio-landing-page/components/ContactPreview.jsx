import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
 const handleButtonClick = () => {
    window.location.href = 'tel:+917079888582';
  };
const ContactPreview = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    {
      icon: 'Mail',
      label: 'Email',
      value: 'chitranjankr2412@gmail.com',
      href: 'mailto:chitranjankr2412@gmail.com'
    },
    {
      icon: 'Phone',
      label: 'Phone',
      value: '+917079888582',
      href: 'tel:+917079888582'
    },
    {
      icon: 'MapPin',
      label: 'Location',
      value: 'Gurugram,Haryana',
      href: 'https://maps.app.goo.gl/YA84AnwJLf1fVQ23A'
    },
    {
      icon: 'Linkedin',
      label: 'LinkedIn',
      value: 'Chitranjan Kumar',
      href: 'https://www.linkedin.com/in/chitranjan-kumar-/'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsSubmitting(true);
    
    // Mock form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Reset form
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
    
    // Show success message (in real app, you'd handle this properly)
    alert('Message sent successfully! I\'ll get back to you soon.');
  };

  const handleViewFullContact = () => {
    const contactElement = document.querySelector('#contact');
    if (contactElement) {
      contactElement?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section id="contact" className="py-20 bg-surface">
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
            Let's Work Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Ready to bring your ideas to life? I'm always excited to discuss new projects and opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-foreground mb-8">
              Get In Touch
            </h3>
            
            <div className="space-y-6 mb-8">
              {contactInfo?.map((info, index) => (
                <motion.a
                  key={info?.label}
                  href={info?.href}
                  target={info?.href?.startsWith('http') ? '_blank' : '_self'}
                  rel={info?.href?.startsWith('http') ? 'noopener noreferrer' : ''}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center p-4 bg-card rounded-xl elevation-subtle hover:elevation-interactive transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4 group-hover:bg-primary/20 transition-colors duration-300">
                    <Icon name={info?.icon} size={20} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">
                      {info?.label}
                    </div>
                    <div className="text-foreground group-hover:text-primary transition-colors duration-300">
                      {info?.value}
                    </div>
                  </div>
                  <Icon 
                    name="ExternalLink" 
                    size={16} 
                    className="ml-auto text-muted-foreground group-hover:text-primary transition-colors duration-300" 
                  />
                </motion.a>
              ))}
            </div>

            {/* Availability Status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-success/10 border border-success/20 rounded-xl p-6"
            >
              <div className="flex items-center mb-3">
                <div className="w-3 h-3 bg-success rounded-full mr-3 animate-pulse"></div>
                <span className="text-success font-medium">Available for new projects</span>
              </div>
              <p className="text-sm text-muted-foreground">
                I'm currently accepting new freelance projects and full-time opportunities. Let's discuss how I can help bring your vision to life.
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-card p-8 rounded-xl elevation-subtle">
              <h3 className="text-2xl font-semibold text-foreground mb-6">
                Send a Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  label="Full Name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData?.name}
                  onChange={handleInputChange}
                  required
                />

                <Input
                  label="Email Address"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData?.email}
                  onChange={handleInputChange}
                  required
                />

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    value={formData?.message}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none bg-input text-foreground placeholder-muted-foreground"
                  />
                </div>

                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  loading={isSubmitting}
                  iconName="Send"
                  iconPosition="right"
                  fullWidth
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>

              <div className="mt-6 pt-6 border-t border-border text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  Prefer a different way to connect?
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleViewFullContact}
                  iconName="MessageSquare"
                  iconPosition="right"
                >
                  View All Contact Options
                </Button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-8 text-white">
            <h3 className="text-2xl font-semibold mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
              Let's discuss your requirements and create something amazing together. I'm just one message away!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="secondary"
                size="lg"
                iconName="Calendar"
                iconPosition="right"
                className="bg-white text-primary hover:bg-white/90"
                onClick={handleButtonClick}
              >
                Schedule a Call
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="FileText"
                iconPosition="right"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                View Resume
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactPreview;