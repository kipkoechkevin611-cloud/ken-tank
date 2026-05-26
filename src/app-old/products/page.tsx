"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Search, Droplets, Filter, ShoppingCart, Star, Shield, Zap, Award } from "lucide-react";
import { products, categories } from "@/data/products";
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

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") || "All Products";
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    let filtered = products;

    if (selectedCategory !== "All Products") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.capacity.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [selectedCategory, searchQuery]);

  const { addToCart } = useCart();

  return (
    <div className="min-h-screen pt-20">
      {/* Header Section */}
      <section className="gradient-primary py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-display text-white mb-4">
              Premium Water Storage Solutions
            </h1>
            <p className="text-body-lg text-sky-100 max-w-2xl mx-auto">
              Browse our complete range of industrial-grade water tanks and waste management products
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="bg-white dark:bg-slate-800 py-6 md:py-8 shadow-premium sticky top-20 z-40">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Filter className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                aria-label="Filter by category"
                className="px-4 py-3 rounded-full border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section bg-slate-50 dark:bg-slate-900">
        <div className="container">
          {filteredProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <Droplets className="w-16 h-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                No products found
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                Try adjusting your search or filter criteria
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 grid-gap">
              {filteredProducts.map((product, index) => (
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
          )}

          {/* Results Count */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 text-center"
          >
            <p className="text-slate-600 dark:text-slate-400">
              Showing {filteredProducts.length} of {products.length} products
            </p>
          </motion.div>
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
              Need Help Choosing the Right Product?
            </h2>
            <p className="text-body-lg text-sky-100 mb-8">
              Our team is ready to help you find the perfect water storage or waste management solution
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-slate-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-sky-50 transition-all shadow-premium hover:shadow-glow"
              >
                Contact Us
              </Link>
              <a
                href="https://wa.me/254740272542"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 shadow-premium hover:shadow-glow"
              >
                <Droplets className="w-5 h-5" />
                WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
