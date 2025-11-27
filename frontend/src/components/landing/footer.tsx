"use client";

import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import Link from "next/link";
import { motion } from "framer-motion";
import { Youtube, Twitter, Linkedin, Instagram, Globe } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();

  const footerSections = [
    {
      title: "Company",
      links: [
        { name: "About us", href: "/about" },
        { name: "Careers", href: "/careers", badge: "We're hiring!" },
        { name: "Contact Us", href: "/contact" },
      ],
    },
    {
      title: "Product",
      links: [
        { name: "Tools", href: "/tools" },
        { name: "AI Clip Generation", href: "/features" },
        { name: "Feature Request", href: "/feature-request" },
        { name: "How does chopp work", href: "/how-it-works" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Creator stories", href: "/stories" },
        { name: "Blog", href: "/blog" },
        { name: "Become an affiliate", href: "/affiliate" },
        { name: "Help center", href: "/help" },
        { name: "Learning center", href: "/learn" },
      ],
    },
    {
      title: "Best Practices",
      links: [
        { name: "Creator's Guide: Everything You Need to Know", href: "/guide" },
        { name: "How to Turn Long Videos Into Viral Shorts: The Ultimate Guide for 2024", href: "/viral-guide" },
        { name: "Create Videos in Alex Hormozi Style: The Ultimate Guide", href: "/hormozi-guide" },
      ],
    },
    {
      title: "Trust and Legal",
      links: [
        { name: "Terms and Conditions", href: "/terms" },
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Cookie Preferences", href: "/cookies" },
        { name: "Accessibility Statement", href: "/accessibility" },
        { name: "Email protection", href: "/email-protection" },
        { name: "Trust Center", href: "/trust" },
      ],
    },
  ];

  const socialLinks = [
    { name: "YouTube", href: "https://youtube.com", icon: Youtube },
    { name: "Twitter", href: "https://twitter.com", icon: Twitter },
    { name: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
    { name: "Instagram", href: "https://instagram.com", icon: Instagram },
  ];

  return (
    <footer className="w-full py-8 sm:py-12 lg:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto bg-card border border-border/20 rounded-2xl sm:rounded-3xl shadow-2xl px-4 sm:px-8 md:px-12 py-8 sm:py-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 sm:gap-8 mb-8 sm:mb-12">
            {footerSections.map((section, index) => (
              <div key={section.title} className="space-y-3 sm:space-y-4">
                <h3 className="font-semibold text-foreground text-sm sm:text-base">
                  {section.title}
                </h3>
                <ul className="space-y-2 sm:space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <div className="flex items-center gap-2">
                        <Link
                          href={link.href}
                          className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 leading-relaxed"
                        >
                          {link.name}
                        </Link>
                        {link.badge && (
                          <Badge 
                            variant="secondary" 
                            className="text-xs px-2 py-0.5 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors"
                          >
                            {link.badge}
                          </Badge>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Large Chopp Branding */}
          <div className="flex flex-col items-center mb-8 sm:mb-12">
            <Link
              href="/"
              className="text-7xl sm:text-7xl md:text-9xl lg:text-10xl xl:text-10xl font-bold hover:opacity-80 transition-opacity bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent"
            >
              chopp
            </Link>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col sm:flex-row justify-between items-center pt-6 sm:pt-8 border-t border-border/20 gap-4 sm:gap-6">
            {/* Copyright */}
            <div className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left order-2 sm:order-1">
              © {year} chopp Inc. All rights reserved
            </div>

            {/* Language Selector and Social Links */}
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 order-1 sm:order-2">
              {/* Language Selector */}
              <Button
                variant="ghost"
                size="sm"
                className="text-xs sm:text-sm text-muted-foreground hover:text-foreground h-8 px-3"
              >
                <Globe className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                English
              </Button>

              {/* Social Links */}
              <div className="flex space-x-1 sm:space-x-2">
                {socialLinks.map((social) => (
                  <Button
                    key={social.name}
                    asChild
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 sm:h-9 sm:w-9 text-muted-foreground hover:text-foreground"
                  >
                    <Link
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                    >
                      <social.icon className="h-3 w-3 sm:h-4 sm:w-4" />
                    </Link>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
