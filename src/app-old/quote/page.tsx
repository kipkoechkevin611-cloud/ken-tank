"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Droplets, Send, CheckCircle } from "lucide-react";
import { products, categories } from "@/data/products";

export default function QuotePage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    location: "",
    product: "",
    quantity: "1",
    additionalNotes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Create WhatsApp message
    const selectedProduct = products.find((p) => p.id === formData.product);
    const message = encodeURIComponent(
      `NEW QUOTE REQUEST\n\n` +
      `Customer Details:\n` +
      `Name: ${formData.fullName}\n` +
      `Phone: ${formData.phoneNumber}\n` +
      `Email: ${formData.email}\n` +
      `Location: ${formData.location}\n\n` +
      `Order Details:\n` +
      `Product: ${selectedProduct?.name || "Not specified"}\n` +
      `Capacity: ${selectedProduct?.capacity || "N/A"}\n` +
      `Price: KES ${selectedProduct?.price.toLocaleString() || "N/A"}\n` +
      `Quantity: ${formData.quantity}\n` +
      `Total: KES ${selectedProduct ? (selectedProduct.price * parseInt(formData.quantity)).toLocaleString() : "N/A"}\n\n` +
      `Additional Notes:\n${formData.additionalNotes || "None"}`
    );

    // Open WhatsApp with the message
    window.open(`https://wa.me/254740272542?text=${message}`, "_blank");

    setIsSubmitting(false);
    setSubmitStatus("success");
    setFormData({
      fullName: "",
      phoneNumber: "",
      email: "",
      location: "",
      product: "",
      quantity: "1",
      additionalNotes: "",
    });

    setTimeout(() => setSubmitStatus("idle"), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const selectedProduct = products.find((p) => p.id === formData.product);
  const totalCost = selectedProduct ? selectedProduct.price * parseInt(formData.quantity) : 0;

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
              Get a Free Quote
            </h1>
            <p className="text-body-lg text-sky-100 max-w-2xl mx-auto">
              Fill in the form below and we&apos;ll send you a quote via WhatsApp
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quote Form */}
      <section className="section bg-slate-50 dark:bg-slate-900">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Customer Information */}
              <div className="card-premium">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <ShoppingCart className="w-6 h-6 text-sky-600 dark:text-sky-400" />
                  Customer Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="phoneNumber" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phoneNumber"
                      name="phoneNumber"
                      required
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                      placeholder="+254 7XX XXX XXX"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="location" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Delivery Location *
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      required
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                      placeholder="Nairobi, Westlands"
                    />
                  </div>
                </div>
              </div>

              {/* Product Selection */}
              <div className="card-premium">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <Droplets className="w-6 h-6 text-sky-600 dark:text-sky-400" />
                  Product Selection
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="product" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Select Product *
                    </label>
                    <select
                      id="product"
                      name="product"
                      required
                      value={formData.product}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    >
                      <option value="">Choose a product</option>
                      {categories.slice(1).map((category) => (
                        <optgroup key={category} label={category}>
                          {products
                            .filter((p) => p.category === category)
                            .map((product) => (
                              <option key={product.id} value={product.id}>
                                {product.name} - {product.capacity} - KES {product.price.toLocaleString()}
                              </option>
                            ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="quantity" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Quantity *
                    </label>
                    <input
                      type="number"
                      id="quantity"
                      name="quantity"
                      required
                      min="1"
                      value={formData.quantity}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                </div>

                {/* Order Summary */}
                {selectedProduct && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 p-6 bg-sky-50 dark:bg-sky-900/20 rounded-xl border border-sky-200 dark:border-sky-800"
                  >
                    <h3 className="font-bold text-slate-900 dark:text-white mb-4">Order Summary</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-slate-700 dark:text-slate-300">
                        <span>Product:</span>
                        <span className="font-semibold">{selectedProduct.name}</span>
                      </div>
                      <div className="flex justify-between text-slate-700 dark:text-slate-300">
                        <span>Capacity:</span>
                        <span className="font-semibold">{selectedProduct.capacity}</span>
                      </div>
                      <div className="flex justify-between text-slate-700 dark:text-slate-300">
                        <span>Unit Price:</span>
                        <span className="font-semibold">KES {selectedProduct.price.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-slate-700 dark:text-slate-300">
                        <span>Quantity:</span>
                        <span className="font-semibold">{formData.quantity}</span>
                      </div>
                      <div className="border-t border-sky-200 dark:border-sky-800 pt-2 mt-2">
                        <div className="flex justify-between text-lg font-bold text-slate-900 dark:text-white">
                          <span>Total:</span>
                          <span className="text-sky-600 dark:text-sky-400">KES {totalCost.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Additional Notes */}
              <div className="card-premium">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                  Additional Notes
                </h2>
                <div>
                  <label htmlFor="additionalNotes" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Any special requirements or questions?
                  </label>
                  <textarea
                    id="additionalNotes"
                    name="additionalNotes"
                    rows={4}
                    value={formData.additionalNotes}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"
                    placeholder="I need installation service, delivery on weekends, etc."
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-emerald-600 hover:to-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-premium hover:shadow-glow"
              >
                {isSubmitting ? (
                  "Processing..."
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Quote Request via WhatsApp
                  </>
                )}
              </button>

              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-400 dark:border-emerald-600 rounded-xl text-emerald-800 dark:text-emerald-200 flex items-center gap-3"
                >
                  <CheckCircle className="w-6 h-6 flex-shrink-0" />
                  <div>
                    <p className="font-bold">Quote Request Sent!</p>
                    <p className="text-sm">We&apos;ll get back to you via WhatsApp shortly.</p>
                  </div>
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section bg-white dark:bg-slate-800">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-heading text-slate-900 dark:text-white mb-4">
              How It Works
            </h2>
            <p className="text-body-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Get your quote in 3 simple steps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 grid-gap">
            {[
              {
                step: "1",
                title: "Fill the Form",
                description: "Complete the quote request form with your details and product preferences",
              },
              {
                step: "2",
                title: "Send via WhatsApp",
                description: "Your request is sent directly to our team via WhatsApp for immediate attention",
              },
              {
                step: "3",
                title: "Get Your Quote",
                description: "We'll respond with a detailed quote including delivery and installation options",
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
              Need Help Choosing?
            </h2>
            <p className="text-body-lg text-sky-100 mb-8 max-w-2xl mx-auto">
              Our team is ready to help you find the perfect water storage solution
            </p>
            <a
              href="https://wa.me/254740272542"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-emerald-700 transition-all shadow-premium hover:shadow-glow"
            >
              <Droplets className="w-5 h-5" />
              Chat with Us
            </a>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
