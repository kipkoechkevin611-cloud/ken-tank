"use client";

import { motion } from "framer-motion";
import { Shield, Users, Award, Target, Heart, CheckCircle, Droplets } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: Shield,
      title: "Quality First",
      description: "We never compromise on quality. Every tank meets international standards and is KEBS certified for safe drinking water storage.",
    },
    {
      icon: Users,
      title: "Customer Focus",
      description: "Our customers are at the heart of everything we do. We provide exceptional service and support before, during, and after every sale.",
    },
    {
      icon: Award,
      title: "Innovation",
      description: "We continuously improve our products and processes to bring you the latest in water storage technology.",
    },
    {
      icon: Heart,
      title: "Integrity",
      description: "We conduct business with honesty and transparency. What we promise is what we deliver.",
    },
  ];

  const milestones = [
    { year: "2014", title: "Founded", description: "KENTANK SUPPLIES was established in Nairobi" },
    { year: "2016", title: "Expansion", description: "Expanded to serve all major counties in Kenya" },
    { year: "2018", title: "5000+ Customers", description: "Reached milestone of 5,000 satisfied customers" },
    { year: "2020", title: "Full Coverage", description: "Achieved nationwide delivery to all 47 counties" },
    { year: "2024", title: "Market Leader", description: "Became Kenya's leading water tank supplier" },
  ];

  const team = [
    {
      name: "John Kamau",
      role: "Founder & CEO",
      description: "Visionary leader with 15+ years in the water storage industry",
    },
    {
      name: "Mary Wanjiku",
      role: "Operations Manager",
      description: "Expert in logistics and supply chain management",
    },
    {
      name: "Peter Ochieng",
      role: "Technical Director",
      description: "Specialist in water storage systems and installation",
    },
    {
      name: "Grace Muthoni",
      role: "Customer Relations",
      description: "Dedicated to ensuring customer satisfaction",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="gradient-primary py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-display text-white mb-4">
              About KENTANK SUPPLIES
            </h1>
            <p className="text-body-lg text-sky-100 max-w-3xl mx-auto">
              Kenya&apos;s trusted partner for premium water storage solutions since 2014
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section bg-white dark:bg-slate-800">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-heading text-slate-900 dark:text-white mb-6">
                Our Story
              </h2>
              <p className="text-body text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                Founded in 2014, KENTANK SUPPLIES started with a simple mission: to provide
                Kenyans with access to high-quality, affordable water storage solutions.
                What began as a small operation in Nairobi has grown into Kenya&apos;s leading
                water tank supplier.
              </p>
              <p className="text-body text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                We understand the importance of reliable water storage in Kenya, where
                water scarcity is a real challenge. Our tanks are designed to withstand
                the harsh African climate while keeping your water safe and clean.
              </p>
              <p className="text-body text-slate-600 dark:text-slate-400 leading-relaxed">
                Today, we serve thousands of customers across all 47 counties, from
                individual homeowners to large commercial enterprises. Our commitment
                to quality, service, and innovation remains unchanged.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-sky-100 to-cyan-100 dark:from-sky-900/30 dark:to-cyan-900/30 rounded-3xl p-12 flex items-center justify-center h-96 shadow-premium"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Droplets className="w-48 h-48 text-sky-600 dark:text-sky-400" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section bg-slate-50 dark:bg-slate-900">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 grid-gap">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="card-premium"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-primary mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Our Mission
              </h3>
              <p className="text-body text-slate-600 dark:text-slate-400 leading-relaxed">
                To provide every Kenyan with access to high-quality, affordable, and
                reliable water storage solutions that improve their quality of life and
                contribute to sustainable water management.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -4 }}
              className="card-premium"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-primary mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Our Vision
              </h3>
              <p className="text-body text-slate-600 dark:text-slate-400 leading-relaxed">
                To be the most trusted and innovative water storage solutions provider
                in East Africa, setting the standard for quality, service, and
                sustainability in the industry.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section bg-white dark:bg-slate-800">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-heading text-slate-900 dark:text-white mb-4">
              Our Core Values
            </h2>
            <p className="text-body-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-gap">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="card-premium p-6 text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-primary mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="section bg-slate-50 dark:bg-slate-900">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-heading text-slate-900 dark:text-white mb-4">
              Our Journey
            </h2>
            <p className="text-body-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Key milestones in our growth story
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-sky-600 hidden lg:block" />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex flex-col lg:flex-row gap-8 items-center ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                    }`}
                >
                  <div className="flex-1">
                    <div className="card-premium">
                      <span className="text-3xl font-bold text-sky-600 dark:text-sky-400">
                        {milestone.year}
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-2 mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                  <div className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full gradient-primary z-10">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section bg-white dark:bg-slate-800">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-heading text-slate-900 dark:text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-body-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              The dedicated professionals behind KENTANK SUPPLIES
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-gap">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="card-premium text-center"
              >
                <div className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center gradient-primary">
                  <Users className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-sky-600 dark:text-sky-400 font-semibold mb-3">
                  {member.role}
                </p>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-lg gradient-primary">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-heading text-white mb-4">
              Join the KENTANK Family
            </h2>
            <p className="text-body-lg text-sky-100 mb-8 max-w-2xl mx-auto">
              Experience the difference of working with Kenya&apos;s trusted water storage experts
            </p>
            <a
              href="https://wa.me/254740272542"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-emerald-700 transition-all shadow-premium hover:shadow-glow"
            >
              <Droplets className="w-5 h-5" />
              Contact Us Today
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
