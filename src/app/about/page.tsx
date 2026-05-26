"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Shield, Truck, Clock, Award, Droplets } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20 pb-20">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-gradient-to-br from-blue-600 to-blue-700 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/Tank Installation & Delivery Scenes.jpeg')] bg-cover bg-center opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              About KENTANK Supplies
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
              Kenya&apos;s leading water storage solutions provider with over 10 years of experience
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                KENTANK Supplies has been at the forefront of water storage innovation in Kenya for over a decade. Founded with a mission to provide reliable, durable, and affordable water storage solutions, we have grown to become the trusted choice for homes, farms, schools, and businesses across the country.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Our commitment to quality and customer satisfaction has made us a leader in the industry. We use only the finest materials and cutting-edge manufacturing processes to ensure our water tanks meet the highest standards of durability and safety.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Today, we serve customers in all 47 counties, providing not just products but complete water storage solutions including delivery, installation, and after-sales support.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-96 bg-gray-100 rounded-2xl overflow-hidden"
            >
              <Image
                src="/Tank Installation & Delivery Scenes1.jpeg"
                alt="Tank Installation"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose KENTANK?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our commitment to excellence sets us apart
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "Durable Materials",
                description: "UV-stabilized, food-grade polyethylene material that lasts for years",
              },
              {
                icon: Droplets,
                title: "UV Protection",
                description: "Advanced UV protection ensures your water stays safe and clean",
              },
              {
                icon: Award,
                title: "Food-Grade Tanks",
                description: "Safe for storing drinking water with BPA-free materials",
              },
              {
                icon: Clock,
                title: "Long Lifespan",
                description: "Built to last with 5-year warranty on all our products",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-blue-100 flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-96 bg-gray-100 rounded-2xl overflow-hidden"
            >
              <Image
                src="/product display.jpeg"
                alt="Our Products"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our Commitment
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                At KENTANK Supplies, we believe that every Kenyan deserves access to clean, safe water storage. That&apos;s why we&apos;ve dedicated ourselves to manufacturing water tanks that are not only affordable but also built to last.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Our team of experts works tirelessly to ensure that every tank that leaves our factory meets our rigorous quality standards. We continuously invest in research and development to improve our products and stay ahead of industry trends.
              </p>
              <div className="flex items-center gap-3">
                <Truck className="w-6 h-6 text-blue-600" />
                <p className="text-gray-900 font-semibold">
                  Fast delivery across Kenya with professional installation
                </p>
              </div>
            </motion.div>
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
              Ready to Get Started?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Browse our products and find the perfect water storage solution for your needs
            </p>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 bg-white text-blue-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-all shadow-xl"
            >
              View Our Products
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
