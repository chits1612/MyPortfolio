import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import emailjs from 'emailjs-com';  // Import EmailJS SDK
emailjs.init('0kXWVaOh9pm612tWa');

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData?.name?.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData?.name?.trim()?.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Subject validation
    if (!formData?.subject?.trim()) {
      newErrors.subject = 'Subject is required';
    } else if (formData?.subject?.trim()?.length < 5) {
      newErrors.subject = 'Subject must be at least 5 characters';
    }

    // Message validation
    if (!formData?.message?.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData?.message?.trim()?.length < 20) {
      newErrors.message = 'Message must be at least 20 characters';
    } else if (formData?.message?.trim()?.length > 1000) {
      newErrors.message = 'Message must be less than 1000 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Send email using EmailJS
      const result = await emailjs.sendForm(
        'service_o1yw8qc', // Your EmailJS service ID
        'emplate_50hwucw', // Your EmailJS template ID
        e.target, // Pass the form to the template
        '0kXWVaOh9pm612tWa' // Your EmailJS user ID
      );
      
      console.log('Email sent successfully:', result.text);
      setIsSubmitted(true);

      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          company: '',
          subject: '',
          message: ''
        });
        setIsSubmitted(false);
      }, 3000);
      
    } catch (error) {
      console.error('Form submission error:', error);
      setErrors({ submit: 'Failed to send message. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const subjectOptions = [
    "General Inquiry",
    "Job Opportunity",
    "Project Collaboration",
    "Freelance Work",
    "Technical Consultation",
    "Other"
  ];

  if (isSubmitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-scale-in">
          <Icon name="CheckCircle" size={32} className="text-success" />
        </div>
        <h3 className="text-2xl font-semibold text-foreground mb-2">
          Message Sent Successfully!
        </h3>
        <p className="text-muted-foreground mb-6">
          Thank you for reaching out. I'll get back to you within 24 hours.
        </p>
        <Button
          variant="outline"
          onClick={() => setIsSubmitted(false)}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">
          Get In Touch
        </h2>
        <p className="text-muted-foreground">
          Have a project in mind? Let's discuss how we can work together to bring your ideas to life.
        </p>
      </div>
      {/* Form Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Full Name"
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={formData?.name}
          onChange={handleInputChange}
          error={errors?.name}
          required
        />

        <Input
          label="Email Address"
          type="email"
          name="email"
          placeholder="your.email@company.com"
          value={formData?.email}
          onChange={handleInputChange}
          error={errors?.email}
          required
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Company"
          type="text"
          name="company"
          placeholder="Your company name (optional)"
          value={formData?.company}
          onChange={handleInputChange}
        />

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Subject <span className="text-error">*</span>
          </label>
          <select
            name="subject"
            value={formData?.subject}
            onChange={handleInputChange}
            className={`w-full px-3 py-2 border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-fast ${errors?.subject ? 'border-error' : 'border-border'}`}
            required
          >
            <option value="">Select a subject</option>
            {subjectOptions?.map((option, index) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors?.subject && (
            <p className="mt-1 text-sm text-error">{errors?.subject}</p>
          )}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Message <span className="text-error">*</span>
        </label>
        <textarea
          name="message"
          rows={6}
          placeholder="Tell me about your project, timeline, and any specific requirements..."
          value={formData?.message}
          onChange={handleInputChange}
          className={`w-full px-3 py-2 border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-fast resize-none ${errors?.message ? 'border-error' : 'border-border'}`}
          required
        />
        <div className="flex justify-between items-center mt-1">
          {errors?.message ? (
            <p className="text-sm text-error">{errors?.message}</p>
          ) : (
            <p className="text-sm text-muted-foreground">
              Minimum 20 characters required
            </p>
          )}
          <p className="text-sm text-muted-foreground">
            {formData?.message?.length}/1000
          </p>
        </div>
      </div>
      {/* Submit Error */}
      {errors?.submit && (
        <div className="p-4 bg-error/10 border border-error/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="AlertCircle" size={16} className="text-error" />
            <p className="text-sm text-error">{errors?.submit}</p>
          </div>
        </div>
      )}
      {/* Submit Button */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          type="submit"
          variant="default"
          size="lg"
          loading={isSubmitting}
          disabled={isSubmitting}
          iconName="Send"
          iconPosition="right"
          className="flex-1"
        >
          {isSubmitting ? 'Sending Message...' : 'Send Message'}
        </Button>
        
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => {
            setFormData({
              name: '',
              email: '',
              company: '',
              subject: '',
              message: ''
            });
            setErrors({});
          }}
          disabled={isSubmitting}
        >
          Clear Form
        </Button>
      </div>
      {/* Additional Info */}
      <div className="text-center pt-4 border-t border-border">
        <p className="text-sm text-muted-foreground">
          By submitting this form, you agree to our privacy policy and terms of service.
        </p>
      </div>
    </form>
  );
};

export default ContactForm;
