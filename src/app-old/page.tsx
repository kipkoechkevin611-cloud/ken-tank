"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Shield, Truck, Clock, Award, Droplets, CheckCircle, Star, ChevronRight, ShoppingCart, Zap, Recycle, Trash2 } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";

const getBadgeIcon = (badge?: string) => {
  switch (badge) {
    case "Best Seller":
      return <Star className="w-4 h-4" />;
    case "Premium":
      return <Award className="w-4 h-4" />;
    case "Heavy Duty":
      return <Shield className="w-4 h-4" />;
    case "New":
      return <Zap className="w-4 h-4" />;
    default:
      return null;
  }
};

const getBadgeColor = (badge?: string) => {
  switch (badge) {
    case "Best Seller":
      return "bg-amber-500 text-white";
    case "Premium":
      return "bg-purple-600 text-white";
    case "Heavy Duty":
      return "bg-slate-800 text-white";
    case "New":
      return "bg-emerald-500 text-white";
    default:
      return "hidden";
  }
};

const handleWhatsAppOrder = (product: typeof products[0]) => {
  const message = encodeURIComponent(
    `NEW ORDER REQUEST\n\n` +
    `Product: ${product.name}\n` +
    `Capacity: ${product.capacity}\n` +
    `Price: KES ${product.price.toLocaleString()}\n\n` +
    `Please provide delivery information and payment details.`
  );
  window.open(`https://wa.me/254740272542?text=${message}`, "_blank");
};

export default function Home() {
  const stats = [
    { value: "5000+", label: "Happy Customers" },
    { value: "50+", label: "Tanks Delivered Daily" },
    { value: "47", label: "Counties Covered" },
    { value: "10+", label: "Years Experience" },
  ];

  const features = [
    {
      icon: Shield,
      title: "Premium Quality",
      description: "Food-grade polyethylene tanks safe for drinking water with 5-year warranty",
    },
    {
      icon: Truck,
      title: "Nationwide Delivery",
      description: "Fast and reliable delivery to all 47 counties in Kenya",
    },
    {
      icon: Clock,
      title: "Quick Installation",
      description: "Professional installation services available nationwide",
    },
    {
      icon: Award,
      title: "Certified Products",
      description: "KEBS certified water tanks meeting international standards",
    },
  ];

  const testimonials = [
    {
      name: "John Kamau",
      location: "Nairobi",
      rating: 5,
      text: "Excellent quality tanks and fast delivery. The team was very professional and the installation was smooth.",
    },
    {
      name: "Mary Wanjiku",
      location: "Mombasa",
      rating: 5,
      text: "Best water tanks in Kenya! We've been using KENTANK for our hotel for 3 years now. Highly recommended.",
    },
    {
      name: "Peter Ochieng",
      location: "Kisumu",
      rating: 5,
      text: "Great customer service and competitive prices. The 5000L tank has been perfect for our farm.",
    },
  ];

  const faqs = [
    {
      question: "What is the warranty on your water tanks?",
      answer: "All our water tanks come with a 5-year warranty against manufacturing defects. This covers any issues with the tank structure or material quality.",
    },
    {
      question: "Do you deliver outside Nairobi?",
      answer: "Yes! We deliver to all 47 counties in Kenya. Our delivery network covers major towns and rural areas with reliable transport services.",
    },
    {
      question: "Are your tanks safe for drinking water?",
      answer: "Absolutely. All our tanks are made from food-grade polyethylene that is KEBS certified and safe for storing drinking water.",
    },
    {
      question: "Do you offer installation services?",
      answer: "Yes, we provide professional installation services across Kenya. Our team ensures proper setup and positioning for optimal performance.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept M-Pesa, bank transfers, and cash payments. For large orders, we also offer flexible payment terms.",
    },
  ];

  const featuredProducts = products.slice(0, 5);
  const { addToCart } = useCart();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-sky-900 to-cyan-800">
        {/* Background Image */}
        <div className="absolute inset-0 bg-cover bg-center opacity-20 bg-[url('/heroe.jpeg')]" />

        {/* Animated Background Elements */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-0 left-0 w-96 h-96 bg-sky-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.3, 1, 1.3],
            rotate: [180, 0, 180],
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-1/2 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"
        />

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="container relative z-10 pt-24 pb-16 md:pt-32 md:pb-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6 md:space-y-8"
            >
              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-wrap gap-3"
              >
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span className="text-white/90 text-sm font-medium">Durable</span>
                </div>
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span className="text-white/90 text-sm font-medium">UV Resistant</span>
                </div>
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                  <CheckCircle className="w-4 h-4 text-sky-400" />
                  <span className="text-white/90 text-sm font-medium">Food Safe</span>
                </div>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-display text-white leading-tight"
              >
                Reliable Water Storage
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-cyan-300">
                  Solutions in Kenya
                </span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-body-lg text-sky-100/90 max-w-2xl"
              >
                Premium industrial-grade water tanks and waste management solutions.
                Trusted by thousands of homes, businesses, and industries across Kenya.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 pt-2"
              >
                <Link
                  href="/products"
                  className="group flex items-center justify-center gap-2 bg-white text-slate-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-sky-50 transition-all duration-300 shadow-premium hover:shadow-glow hover:-translate-y-1"
                >
                  Shop Tanks
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="https://wa.me/254740272542"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-premium hover:shadow-glow hover:-translate-y-1"
                >
                  <Droplets className="w-5 h-5" />
                  Order via WhatsApp
                </a>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/20"
              >
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + index * 0.1, type: "spring" }}
                    className="text-center"
                  >
                    <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-sky-200/80">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Content - Floating Tank Cards */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative hidden lg:block"
            >
              {/* Main Tank Card */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <div className="w-full aspect-square max-w-md mx-auto bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-premium">
                  <div className="w-full h-full bg-gradient-to-br from-sky-400/20 to-cyan-400/20 rounded-2xl flex items-center justify-center">
                    <Droplets className="w-48 h-48 text-sky-300" />
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge Cards */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -top-4 -right-4 bg-white backdrop-blur-xl rounded-2xl p-4 shadow-premium border border-white/20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">5-Year</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Warranty</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -left-4 bg-white backdrop-blur-xl rounded-2xl p-4 shadow-premium border border-white/20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">KEBS</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Certified</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ChevronRight className="w-8 h-8 text-white/60 rotate-90" />
        </motion.div>
      </section>

      {/* Featured Products Section */}
      <section className="section bg-slate-50 dark:bg-slate-900">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-heading text-slate-900 dark:text-white mb-4">
              Featured Water Tanks
            </h2>
            <p className="text-body-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Our most popular water storage solutions trusted by customers across Kenya
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 grid-gap">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -12, scale: 1.02 }}
                className="card-premium group overflow-hidden relative"
              >
                {/* Badge */}
                {product.badge && (
                  <div className={`absolute top-4 left-4 z-20 ${getBadgeColor(product.badge)} px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg`}>
                    {getBadgeIcon(product.badge)}
                    {product.badge}
                  </div>
                )}

                {/* Product Image */}
                <div className="relative h-64 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 3 }}
                    transition={{ duration: 0.4 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </motion.div>
                  <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shadow-sm">
                    {product.category}
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-3 text-sm font-medium">
                    {product.capacity}
                  </p>
                  <p className="text-slate-500 dark:text-slate-500 mb-4 text-xs line-clamp-2">
                    {product.description}
                  </p>

                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-sky-600 dark:text-sky-400">
                      KES {product.price.toLocaleString()}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Link
                      href={`/products/${product.id}`}
                      className="flex-1 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-center py-3 rounded-xl font-semibold text-sm hover:bg-sky-600 dark:hover:bg-sky-400 transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-gradient-to-r from-sky-500 to-sky-600 text-white text-center py-3 rounded-xl font-semibold text-sm hover:from-sky-600 hover:to-sky-700 transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-glow"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-sky-600 dark:hover:bg-sky-400 transition-all shadow-premium hover:shadow-glow"
            >
              View All Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section bg-white dark:bg-slate-800">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-heading text-slate-900 dark:text-white mb-4">
              Why Choose KENTANK?
            </h2>
            <p className="text-body-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              We deliver excellence in every aspect of our service
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-gap">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="card-premium text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tank Categories Section */}
      <section className="section bg-slate-50 dark:bg-slate-900">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-heading text-slate-900 dark:text-white mb-4">
              Water Tank Categories
            </h2>
            <p className="text-body-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Find the perfect water storage solution for your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 grid-gap">
            {[
              { name: "Vertical Tanks", icon: Droplets, description: "Standard vertical tanks for all applications", count: "17 sizes" },
              { name: "Horizontal Tanks", icon: Droplets, description: "Space-efficient horizontal design", count: "2 sizes" },
              { name: "Loft Tanks", icon: Droplets, description: "Compact tanks for confined spaces", count: "1 size" },
              { name: "Septic Tanks", icon: Shield, description: "Durable wastewater management", count: "1 size" },
              { name: "Underground Tanks", icon: Shield, description: "Discreet underground storage", count: "1 size" },
            ].map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -8 }}
                className="card-premium cursor-pointer group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl gradient-primary text-white">
                    <category.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{category.count}</p>
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                  {category.description}
                </p>
                <Link
                  href={`/products?category=${encodeURIComponent(category.name)}`}
                  className="text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 font-medium flex items-center gap-2 group-hover:gap-3 transition-all"
                >
                  View Products
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bins & Waste Solutions Section */}
      <section className="section bg-white dark:bg-slate-800">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-heading text-slate-900 dark:text-white mb-4">
              Bins & Waste Solutions
            </h2>
            <p className="text-body-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Premium waste management products for residential and commercial use
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 grid-gap">
            {[
              { name: "Wheel Bins", icon: Trash2, description: "120L - 240L wheel bins for residential use", count: "2 sizes" },
              { name: "Commercial Bins", icon: Trash2, description: "360L commercial bins for businesses", count: "1 size" },
              { name: "Industrial Bins", icon: Trash2, description: "660L industrial bins for heavy use", count: "1 size" },
              { name: "Outdoor Bins", icon: Trash2, description: "500L outdoor bins for public spaces", count: "1 size" },
              { name: "Recycling Bins", icon: Recycle, description: "Color-coded recycling bin sets", count: "1 set" },
            ].map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -8 }}
                className="card-premium cursor-pointer group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
                    <category.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{category.count}</p>
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                  {category.description}
                </p>
                <Link
                  href={`/products?category=${encodeURIComponent(category.name)}`}
                  className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium flex items-center gap-2 group-hover:gap-3 transition-all"
                >
                  View Products
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industrial Storage Solutions Section */}
      <section className="section bg-slate-50 dark:bg-slate-900">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-heading text-slate-900 dark:text-white mb-4">
              Industrial Storage Solutions
            </h2>
            <p className="text-body-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Large-scale water storage for industrial, commercial, and municipal applications
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-gap">
            {products.filter(p => parseInt(p.capacity) >= 5000).slice(0, 6).map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="card-premium group overflow-hidden relative"
              >
                {product.badge && (
                  <div className={`absolute top-4 left-4 z-20 ${getBadgeColor(product.badge)} px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg`}>
                    {getBadgeIcon(product.badge)}
                    {product.badge}
                  </div>
                )}

                <div className="relative h-56 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 3 }}
                    transition={{ duration: 0.4 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </motion.div>
                  <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shadow-sm">
                    {product.capacity}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-sky-600 dark:text-sky-400">
                      KES {product.price.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <Link
                      href={`/products/${product.id}`}
                      className="flex-1 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-center py-3 rounded-xl font-semibold text-sm hover:bg-sky-600 dark:hover:bg-sky-400 transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-gradient-to-r from-sky-500 to-sky-600 text-white text-center py-3 rounded-xl font-semibold text-sm hover:from-sky-600 hover:to-sky-700 transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-glow"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-sky-600 dark:hover:bg-sky-400 transition-all shadow-premium hover:shadow-glow"
            >
              View All Industrial Tanks
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Delivery Across Kenya Section */}
      <section className="section bg-white dark:bg-slate-800">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-heading text-slate-900 dark:text-white mb-4">
              Delivery Across Kenya
            </h2>
            <p className="text-body-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Fast and reliable delivery to all 47 counties in Kenya
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-gap">
            {[
              { icon: Truck, title: "Nationwide Delivery", description: "Fast delivery to all 47 counties" },
              { icon: Clock, title: "Quick Turnaround", description: "Most orders delivered within 3-5 days" },
              { icon: Shield, title: "Safe Transport", description: "Professional handling and installation" },
              { icon: Award, title: "Free Installation", description: "Professional setup on qualifying orders" },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="card-premium text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/delivery"
              className="inline-flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-sky-600 dark:hover:bg-sky-400 transition-all shadow-premium hover:shadow-glow"
            >
              View Delivery Information
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Commercial Solutions Section */}
      <section className="section bg-slate-50 dark:bg-slate-900">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-heading text-slate-900 dark:text-white mb-4">
              Commercial Solutions
            </h2>
            <p className="text-body-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Tailored water storage solutions for businesses, industries, and institutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-gap">
            {[
              {
                icon: Droplets,
                title: "Hotels & Restaurants",
                description: "Reliable water supply for hospitality businesses with various tank sizes",
                products: "5000L - 24000L tanks"
              },
              {
                icon: Shield,
                title: "Hospitals & Clinics",
                description: "Food-grade water storage for healthcare facilities",
                products: "1000L - 10000L tanks"
              },
              {
                icon: Award,
                title: "Schools & Institutions",
                description: "Durable water storage for educational institutions",
                products: "2000L - 15000L tanks"
              },
              {
                icon: Truck,
                title: "Industrial Facilities",
                description: "Heavy-duty storage for manufacturing and processing plants",
                products: "5000L - 24000L tanks"
              },
              {
                icon: Clock,
                title: "Apartment Complexes",
                description: "Centralized water storage for residential buildings",
                products: "3000L - 15000L tanks"
              },
              {
                icon: CheckCircle,
                title: "Agriculture & Farming",
                description: "Irrigation and farm water storage solutions",
                products: "1000L - 24000L tanks"
              },
            ].map((solution, index) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="card-premium group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl gradient-primary text-white group-hover:scale-110 transition-transform duration-300">
                    <solution.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                    {solution.title}
                  </h3>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm leading-relaxed">
                  {solution.description}
                </p>
                <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400 font-medium text-sm">
                  <Droplets className="w-4 h-4" />
                  {solution.products}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-sky-600 dark:hover:bg-sky-400 transition-all shadow-premium hover:shadow-glow"
            >
              Get Commercial Quote
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="section-lg gradient-primary">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 grid-gap">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2, type: "spring" }}
                  className="text-5xl md:text-6xl font-bold text-white mb-2"
                >
                  {stat.value}
                </motion.div>
                <p className="text-sky-100 text-lg">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section bg-white dark:bg-slate-800">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-heading text-slate-900 dark:text-white mb-4">
              What Our Customers Say
            </h2>
            <p className="text-body-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Trusted by thousands of satisfied customers across Kenya
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 grid-gap">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="card-premium"
              >
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-700 dark:text-slate-300 mb-6 italic text-body leading-relaxed">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                  <p className="font-bold text-slate-900 dark:text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    {testimonial.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section bg-slate-50 dark:bg-slate-900">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-heading text-slate-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-body-lg text-slate-600 dark:text-slate-400">
              Got questions? We&apos;ve got answers.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
                className="card-premium overflow-hidden"
              >
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-sky-600 dark:text-sky-400 flex-shrink-0 mt-1" />
                    {faq.question}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 ml-9 text-body leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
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
              Ready to Order Your Water Tank?
            </h2>
            <p className="text-body-lg text-sky-100 mb-8 max-w-2xl mx-auto">
              Contact us today for a free quote or order directly via WhatsApp
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="bg-white text-slate-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-sky-50 transition-all shadow-premium hover:shadow-glow"
              >
                Get Free Quote
              </Link>
              <a
                href="https://wa.me/254740272542"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 shadow-premium hover:shadow-glow"
              >
                <Droplets className="w-5 h-5" />
                WhatsApp Order
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
