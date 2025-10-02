'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

// Animation wrapper component
function FadeInSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

// Hero Section
function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-background to-background" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"
        >
          Building AI-Powered Solutions for Modern Businesses
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-primary/80 mb-12 max-w-3xl mx-auto"
        >
          We create intelligent software that solves real problems and drives measurable results.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          href="#contact"
          className="inline-block bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/50"
        >
          Get in Touch
        </motion.a>
      </div>
    </section>
  );
}

// What We Do Section
function WhatWeDo() {
  const services = [
    {
      title: "Micro-SaaS Products",
      description: "Focused tools that solve specific business challenges with precision",
      icon: "🎯"
    },
    {
      title: "AI Automation",
      description: "Intelligent workflows that save time and reduce manual work",
      icon: "⚡"
    },
    {
      title: "Custom Solutions",
      description: "Tailored software built for your unique business needs",
      icon: "🔧"
    }
  ];

  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeInSection>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">What We Build</h2>
        </FadeInSection>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <FadeInSection key={service.title} delay={index * 0.2}>
              <div className="bg-surface p-8 rounded-xl hover:bg-surface/80 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/10 group">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                <p className="text-primary/70 leading-relaxed">{service.description}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// Approach Section
function Approach() {
  const principles = [
    {
      title: "Validation First",
      description: "We solve real problems, not imaginary ones"
    },
    {
      title: "Ship Fast",
      description: "Speed to market beats perfection paralysis"
    },
    {
      title: "Data Driven",
      description: "Every decision backed by metrics and feedback"
    }
  ];

  return (
    <section className="py-32 px-6 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <FadeInSection>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Our Approach</h2>
        </FadeInSection>

        <FadeInSection delay={0.2}>
          <p className="text-xl text-primary/80 text-center max-w-3xl mx-auto mb-16 leading-relaxed">
            We believe in building lean, efficient solutions that deliver immediate value.
            No enterprise bloat. No unnecessary complexity. Just software that works.
          </p>
        </FadeInSection>

        <div className="grid md:grid-cols-3 gap-8">
          {principles.map((principle, index) => (
            <FadeInSection key={principle.title} delay={0.3 + index * 0.1}>
              <div className="text-center p-6">
                <h3 className="text-2xl font-semibold mb-4 text-accent">{principle.title}</h3>
                <p className="text-primary/70 leading-relaxed">{principle.description}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact Section
function Contact() {
  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <FadeInSection>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Let&apos;s Talk</h2>
        </FadeInSection>

        <FadeInSection delay={0.2}>
          <p className="text-xl text-primary/80 mb-12">
            Building something? Have a problem to solve? Let&apos;s discuss.
          </p>
        </FadeInSection>

        <FadeInSection delay={0.4}>
          <a
            href="mailto:hello@velantis.com"
            className="inline-block bg-accent hover:bg-accent/90 text-white font-semibold px-10 py-5 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/50 text-lg"
          >
            hello@velantis.com
          </a>
        </FadeInSection>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-surface">
      <div className="max-w-6xl mx-auto text-center text-primary/60">
        <p>&copy; {new Date().getFullYear()} Velantis. All rights reserved.</p>
      </div>
    </footer>
  );
}

// Main Page
export default function Home() {
  return (
    <main>
      <Hero />
      <WhatWeDo />
      <Approach />
      <Contact />
      <Footer />
    </main>
  );
}
