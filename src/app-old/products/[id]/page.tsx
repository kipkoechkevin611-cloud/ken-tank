"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Droplets, Shield, Truck, Award, CheckCircle, ShoppingCart } from "lucide-react";
import { products } from "@/data/products";

export default function ProductDetailPage() {
  const params = useParams();
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Product Not Found
          </h1>
          <Link
            href="/products"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hi, I'm interested in ordering:\n\nProduct: ${product.name}\nCapacity: ${product.capacity}\nPrice: KES ${product.price.toLocaleString()}\n\nPlease provide more information about delivery and payment.`
    );
    window.open(`https://wa.me/254740272542?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Breadcrumb */}
      <section className="bg-slate-50 dark:bg-slate-900 py-4 md:py-6">
        <div className="container">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>
        </div>
      </section>

      {/* Product Details */}
      <section className="section bg-white dark:bg-slate-800">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-br from-sky-100 to-cyan-100 dark:from-sky-900/30 dark:to-cyan-900/30 rounded-3xl p-12 flex items-center justify-center h-96 shadow-premium"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Droplets className="w-48 h-48 text-sky-600 dark:text-sky-400" />
              </motion.div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <span className="inline-block bg-sky-100 dark:bg-sky-900/30 text-sky-800 dark:text-sky-200 px-4 py-2 rounded-full text-sm font-semibold mb-4 border border-sky-200 dark:border-sky-800">
                  {product.category}
                </span>
                <h1 className="text-heading text-slate-900 dark:text-white mb-2">
                  {product.name}
                </h1>
                <p className="text-3xl text-sky-600 dark:text-sky-400 font-bold">
                  KES {product.price.toLocaleString()}
                </p>
              </div>

              <p className="text-body text-slate-600 dark:text-slate-400">
                {product.description}
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1 font-medium">Capacity</p>
                  <p className="font-bold text-slate-900 dark:text-white">{product.capacity}</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1 font-medium">Material</p>
                  <p className="font-bold text-slate-900 dark:text-white">{product.material}</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 col-span-2">
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1 font-medium">Dimensions</p>
                  <p className="font-bold text-slate-900 dark:text-white">{product.dimensions}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleWhatsAppOrder}
                  className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-4 rounded-full font-semibold text-lg hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-premium hover:shadow-glow flex items-center justify-center gap-2"
                >
                  <Droplets className="w-5 h-5" />
                  Order via WhatsApp
                </button>
                <Link
                  href="/quote"
                  className="flex-1 bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-4 rounded-full font-semibold text-lg hover:bg-sky-600 dark:hover:bg-sky-400 transition-all text-center flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Get Quote
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section bg-slate-50 dark:bg-slate-900">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <h2 className="text-heading text-slate-900 dark:text-white mb-4">
              Key Features
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-gap">
            {product.features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="card-premium flex items-start gap-4"
              >
                <CheckCircle className="w-6 h-6 text-sky-600 dark:text-sky-400 flex-shrink-0 mt-1" />
                <p className="text-slate-700 dark:text-slate-300">{feature}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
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
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-gap">
            {[
              {
                icon: Shield,
                title: "5-Year Warranty",
                description: "All our tanks come with a comprehensive warranty",
              },
              {
                icon: Truck,
                title: "Free Delivery",
                description: "Nationwide delivery to all 47 counties",
              },
              {
                icon: Award,
                title: "KEBS Certified",
                description: "Quality certified for drinking water storage",
              },
              {
                icon: CheckCircle,
                title: "Premium Quality",
                description: "Food-grade polyethylene material",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="card-premium p-6 text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-primary mb-4">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">{item.description}</p>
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
              Ready to Order {product.name}?
            </h2>
            <p className="text-body-lg text-sky-100 mb-8">
              Contact us today for quick delivery and professional installation
            </p>
            <button
              onClick={handleWhatsAppOrder}
              className="bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-emerald-700 transition-all shadow-premium hover:shadow-glow flex items-center justify-center gap-2 mx-auto"
            >
              <Droplets className="w-5 h-5" />
              Order via WhatsApp
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
