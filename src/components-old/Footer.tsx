"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Droplets } from "lucide-react";

export default function Footer() {
  const footerLinks = {
    QuickLinks: [
      { name: "Home", href: "/" },
      { name: "Products", href: "/products" },
      { name: "About Us", href: "/about" },
      { name: "Delivery Locations", href: "/delivery" },
      { name: "Contact", href: "/contact" },
      { name: "Get Quote", href: "/quote" },
    ],
    Products: [
      { name: "Vertical Tanks", href: "/products?category=Vertical%20Water%20Tanks" },
      { name: "Horizontal Tanks", href: "/products?category=Horizontal%20Tanks" },
      { name: "Loft Tanks", href: "/products?category=Loft%20Tanks" },
      { name: "Septic Tanks", href: "/products?category=Septic%20Tanks" },
      { name: "Underground Tanks", href: "/products?category=Underground%20Tanks" },
    ],
    Support: [
      { name: "FAQ", href: "/#faq" },
      { name: "Delivery Policy", href: "/delivery" },
      { name: "Terms & Conditions", href: "/terms" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Warranty", href: "/warranty" },
    ],
  };

  const socialLinks = [
    { name: "Facebook", href: "#" },
    { name: "Instagram", href: "#" },
    { name: "Twitter", href: "#" },
    { name: "LinkedIn", href: "#" },
  ];

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer */}
      <div className="container section-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-gap-lg">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <Droplets className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">KENTANK</span>
                <span className="text-xs text-sky-400">SUPPLIES</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Kenya&apos;s leading water storage solutions provider. Premium quality tanks
              for residential, commercial, and industrial use.
            </p>
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3 text-slate-300">
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-sky-400" />
                </div>
                <a href="tel:+254740272542" className="hover:text-sky-400 transition-colors text-sm font-medium">
                  +254 740 272 542
                </a>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-sky-400" />
                </div>
                <a href="mailto:info@kentank.co.ke" className="hover:text-sky-400 transition-colors text-sm font-medium">
                  info@kentank.co.ke
                </a>
              </div>
              <div className="flex items-start gap-3 text-slate-300">
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-sky-400" />
                </div>
                <span className="text-sm">Nairobi, Kenya</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            <h4 className="text-lg font-bold text-white">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.QuickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-sky-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Products */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <h4 className="text-lg font-bold text-white">Products</h4>
            <ul className="space-y-3">
              {footerLinks.Products.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-sky-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support & Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <h4 className="text-lg font-bold text-white">Support</h4>
            <ul className="space-y-3">
              {footerLinks.Support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-sky-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <h4 className="text-lg font-bold text-white mb-4">Follow Us</h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 bg-slate-800 rounded-xl hover:bg-sky-600 transition-colors text-sm font-medium"
                  >
                    {social.name}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} KENTANK SUPPLIES. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-slate-400">
              <Link href="/terms" className="hover:text-sky-400 transition-colors">
                Terms
              </Link>
              <Link href="/privacy" className="hover:text-sky-400 transition-colors">
                Privacy
              </Link>
              <Link href="/cookies" className="hover:text-sky-400 transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
