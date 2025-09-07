import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ContactForm from './components/ContactForm';
import ContactInfo from './components/ContactInfo';
import ContactStats from './components/ContactStats';
import ContactCTA from './components/ContactCTA';

const ContactFormInterface = () => {
  useEffect(() => {
    // Smooth scroll to top when component mounts
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <Helmet>
        <title>Contact - DevPortfolio | Get In Touch</title>
        <meta 
          name="description" 
          content="Ready to start your next project? Contact John Developer for fullstack development services. Specializing in Java backend and Angular frontend solutions." 
        />
        <meta name="keywords" content="contact developer, hire fullstack developer, Java Angular developer, project inquiry" />
        <meta property="og:title" content="Contact - DevPortfolio | Get In Touch" />
        <meta property="og:description" content="Ready to start your next project? Contact John Developer for fullstack development services." />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Main Contact Section */}
        <main id="contact" className="pt-20">
          {/* Hero Section */}
          <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-accent/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in">
                  Let's Build Something
                  <span className="text-primary block">Amazing Together</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-8 animate-slide-up">
                  Have a project in mind? I'm here to help transform your ideas into powerful, scalable solutions using modern technologies.
                </p>
              </div>
            </div>
          </section>

          {/* Stats Section */}
          <section className="py-16 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Why Work With Me?
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  With 3+ years of experience in fullstack development, I've helped numerous clients achieve their goals.
                </p>
              </div>
              <ContactStats />
            </div>
          </section>

          {/* Contact Form & Info Section */}
          <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Contact Form */}
                <div className="lg:col-span-2">
                  <div className="bg-card rounded-2xl p-8 border border-border elevation-subtle">
                    <ContactForm />
                  </div>
                </div>

                {/* Contact Info */}
                <div className="lg:col-span-1">
                  <div className="bg-card rounded-2xl p-8 border border-border elevation-subtle h-fit sticky top-24">
                    <ContactInfo />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-16 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <ContactCTA />
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Frequently Asked Questions
                </h2>
                <p className="text-muted-foreground">
                  Quick answers to common questions about working together.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    question: "What's your typical project timeline?",
                    answer: "Project timelines vary based on complexity, but most web applications take 4-8 weeks from start to finish. I'll provide a detailed timeline during our initial consultation."
                  },
                  {
                    question: "Do you work with international clients?",
                    answer: "Absolutely! I work with clients worldwide and am comfortable with different time zones. I ensure clear communication throughout the project lifecycle."
                  },
                  {
                    question: "What technologies do you specialize in?",
                    answer: "I specialize in Java for backend development and Angular for frontend, but I'm also proficient in React, Spring Boot, PostgreSQL, and various cloud platforms."
                  },
                  {
                    question: "Do you provide ongoing support after project completion?",
                    answer: "Yes, I offer maintenance and support packages to ensure your application continues to run smoothly. This includes bug fixes, updates, and feature enhancements."
                  }
                ]?.map((faq, index) => (
                  <div key={index} className="bg-card rounded-lg p-6 border border-border">
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {faq?.question}
                    </h3>
                    <p className="text-muted-foreground">
                      {faq?.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-foreground text-background py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-semibold text-sm">DP</span>
                </div>
                <span className="text-xl font-semibold">DevPortfolio</span>
              </div>
              <p className="text-background/80 mb-4">
                Fullstack Developer specializing in Java & Angular
              </p>
              <p className="text-background/60 text-sm">
                © {new Date()?.getFullYear()} DevPortfolio. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default ContactFormInterface;