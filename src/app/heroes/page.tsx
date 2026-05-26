"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Shield, Award, Truck, Clock, Heart, Users, ChevronLeft, ChevronRight } from "lucide-react";

export default function HeroesPage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    "/heroes page.jpeg",
    "/heroe.jpeg",
    "/Tank Installation & Delivery Scenes.jpeg",
    "/product display.jpeg",
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen pt-20 pb-20">
      {/* Hero Section with Slideshow */}
      <section className="relative py-20 md:py-28 bg-gradient-to-br from-blue-600 to-blue-700 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img
              src="/logo.jpg"
              alt="KENTANK Logo"
              className="h-32 w-auto object-contain bg-white rounded-lg p-4 shadow-xl"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Our Heroes
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
              The dedicated team behind KENTANK Supplies, working tirelessly to bring clean water to every Kenyan home
            </p>
          </motion.div>

          {/* Slideshow */}
          <div className="relative w-full max-w-4xl mx-auto mt-12 rounded-2xl overflow-hidden shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="relative h-96 md:h-[500px]"
              >
                <Image
                  src={slides[currentSlide]}
                  alt={`Slide ${currentSlide + 1}`}
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6 text-gray-900" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6 text-gray-900" />
            </button>

            {/* Slide Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? "bg-white" : "bg-white/50"
                    }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The passionate individuals who make KENTANK Supplies a success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "John Kamau",
                role: "Founder & CEO",
                description: "Visionary leader with over 15 years of experience in water storage solutions.",
                icon: Award,
              },
              {
                name: "Mary Wanjiku",
                role: "Operations Manager",
                description: "Ensuring smooth operations and exceptional customer service across Kenya.",
                icon: Truck,
              },
              {
                name: "Peter Ochieng",
                role: "Technical Director",
                description: "Expert in product development and quality assurance.",
                icon: Shield,
              },
              {
                name: "Grace Njeri",
                role: "Customer Relations",
                description: "Dedicated to ensuring every customer receives the best service.",
                icon: Heart,
              },
              {
                name: "David Mutua",
                role: "Sales Manager",
                description: "Leading our sales team with passion and expertise.",
                icon: Users,
              },
              {
                name: "Sarah Akinyi",
                role: "Logistics Coordinator",
                description: "Managing deliveries across all 47 counties efficiently.",
                icon: Clock,
              },
            ].map((hero, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-xl p-8 text-center"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
                  <hero.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {hero.name}
                </h3>
                <p className="text-blue-600 font-semibold mb-4">
                  {hero.role}
                </p>
                <p className="text-gray-600">
                  {hero.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Quality First",
                description: "We never compromise on quality. Every product meets the highest standards.",
              },
              {
                title: "Customer Focus",
                description: "Our customers are at the heart of everything we do.",
              },
              {
                title: "Innovation",
                description: "Continuously improving our products and services.",
              },
              {
                title: "Integrity",
                description: "Honest, transparent, and ethical in all our dealings.",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg text-center"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Join Our Team
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Be part of our mission to bring clean water to every Kenyan home
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-blue-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-all shadow-xl"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
