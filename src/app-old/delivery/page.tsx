"use client";

import { motion } from "framer-motion";
import { MapPin, Truck, Clock, CheckCircle, Droplets } from "lucide-react";

export default function DeliveryPage() {
  const regions = [
    {
      name: "Nairobi Region",
      counties: ["Nairobi", "Kiambu", "Machakos", "Kajiado", "Murang'a"],
      deliveryTime: "1-2 days",
      deliveryFee: "Free for orders over KES 50,000",
    },
    {
      name: "Central Region",
      counties: ["Nyeri", "Kirinyaga", "Nyandarua", "Murang'a", "Kiambu"],
      deliveryTime: "2-3 days",
      deliveryFee: "KES 3,000 - KES 5,000",
    },
    {
      name: "Coast Region",
      counties: ["Mombasa", "Kwale", "Kilifi", "Lamu", "Tana River", "Taita Taveta"],
      deliveryTime: "3-5 days",
      deliveryFee: "KES 5,000 - KES 8,000",
    },
    {
      name: "Western Region",
      counties: ["Kakamega", "Bungoma", "Busia", "Vihiga", "Trans Nzoia"],
      deliveryTime: "3-4 days",
      deliveryFee: "KES 4,000 - KES 7,000",
    },
    {
      name: "Nyanza Region",
      counties: ["Kisumu", "Siaya", "Homa Bay", "Migori", "Kisii", "Nyamira"],
      deliveryTime: "2-4 days",
      deliveryFee: "KES 4,000 - KES 6,000",
    },
    {
      name: "Eastern Region",
      counties: ["Meru", "Embu", "Tharaka Nithi", "Isiolo", "Marsabit", "Makueni", "Kitui", "Machakos"],
      deliveryTime: "3-5 days",
      deliveryFee: "KES 4,000 - KES 8,000",
    },
    {
      name: "Rift Valley Region",
      counties: ["Nakuru", "Baringo", "Kericho", "Bomet", "Narok", "Kajiado", "Laikipia", "Turkana", "West Pokot", "Samburu", "Elgeyo Marakwet", "Uasin Gishu"],
      deliveryTime: "2-4 days",
      deliveryFee: "KES 3,000 - KES 7,000",
    },
    {
      name: "North Eastern Region",
      counties: ["Garissa", "Wajir", "Mandera"],
      deliveryTime: "5-7 days",
      deliveryFee: "KES 8,000 - KES 12,000",
    },
  ];

  const deliveryInfo = [
    {
      icon: Truck,
      title: "Nationwide Delivery",
      description: "We deliver to all 47 counties in Kenya using our reliable transport network",
    },
    {
      icon: Clock,
      title: "Fast Turnaround",
      description: "Most orders are delivered within 2-5 business days depending on location",
    },
    {
      icon: CheckCircle,
      title: "Safe Transportation",
      description: "Professional handling ensures your tank arrives in perfect condition",
    },
    {
      icon: MapPin,
      title: "Door-to-Door Service",
      description: "We deliver directly to your location, including installation sites",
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
              Delivery Locations
            </h1>
            <p className="text-body-lg text-sky-100 max-w-3xl mx-auto">
              We deliver premium water tanks to all 47 counties across Kenya
            </p>
          </motion.div>
        </div>
      </section>

      {/* Delivery Info */}
      <section className="section bg-white dark:bg-slate-800">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-gap">
            {deliveryInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="card-premium text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl gradient-primary mb-4">
                  <info.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {info.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  {info.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Regions Grid */}
      <section className="section bg-slate-50 dark:bg-slate-900">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-heading text-slate-900 dark:text-white mb-4">
              Delivery by Region
            </h2>
            <p className="text-body-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Find delivery information for your region
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-gap-sm">
            {regions.map((region, index) => (
              <motion.div
                key={region.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="card-premium"
              >
                <div className="flex items-center gap-3 mb-4">
                  <MapPin className="w-6 h-6 text-sky-600 dark:text-sky-400" />
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {region.name}
                  </h3>
                </div>
                <div className="space-y-3 mb-4">
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-2 font-medium">Counties Covered:</p>
                    <div className="flex flex-wrap gap-1">
                      {region.counties.map((county) => (
                        <span
                          key={county}
                          className="text-xs bg-sky-100 dark:bg-sky-900/30 text-sky-800 dark:text-sky-200 px-2 py-1 rounded border border-sky-200 dark:border-sky-800"
                        >
                          {county}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-500" />
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      {region.deliveryTime}
                    </span>
                  </div>
                  <div className="text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Delivery Fee: </span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {region.deliveryFee}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section className="section bg-white dark:bg-slate-800">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-heading text-slate-900 dark:text-white mb-4">
              How Delivery Works
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 grid-gap">
            {[
              {
                step: "1",
                title: "Place Order",
                description: "Order via WhatsApp, phone, or online form",
              },
              {
                step: "2",
                title: "Confirmation",
                description: "We confirm your order and delivery details",
              },
              {
                step: "3",
                title: "Processing",
                description: "Your tank is prepared for shipment",
              },
              {
                step: "4",
                title: "Delivery",
                description: "Tank delivered to your location",
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="card-premium text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gradient-primary text-white text-2xl font-bold mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Policies */}
      <section className="section bg-slate-50 dark:bg-slate-900">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-heading text-slate-900 dark:text-white mb-4">
              Delivery Policies
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-4">
            {[
              {
                title: "Free Delivery",
                content: "Free delivery for orders over KES 50,000 within Nairobi and its environs. For other regions, free delivery applies to orders over KES 100,000.",
              },
              {
                title: "Installation Service",
                content: "Professional installation is available at an additional cost. Our team ensures proper setup and positioning for optimal performance.",
              },
              {
                title: "Delivery Time",
                content: "Delivery times are estimates and may vary based on weather conditions, road accessibility, and order volume. We strive to deliver within the stated timeframe.",
              },
              {
                title: "Payment Terms",
                content: "Full payment is required before delivery. We accept M-Pesa, bank transfers, and cash payments for large orders.",
              },
              {
                title: "Damage Policy",
                content: "All tanks are inspected before delivery. In case of transit damage, we will replace the tank at no additional cost. Report any damage within 24 hours of delivery.",
              },
            ].map((policy, index) => (
              <motion.div
                key={policy.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
                className="card-premium p-6"
              >
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                  {policy.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">{policy.content}</p>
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
              Ready to Order?
            </h2>
            <p className="text-body-lg text-sky-100 mb-8 max-w-2xl mx-auto">
              Contact us to check delivery availability and get a quote for your location
            </p>
            <a
              href="https://wa.me/254740272542"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-emerald-700 transition-all shadow-premium hover:shadow-glow"
            >
              <Droplets className="w-5 h-5" />
              Check Delivery via WhatsApp
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
