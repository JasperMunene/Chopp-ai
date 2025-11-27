"use client";

import { motion } from "framer-motion";
import { Palette, Users, Zap, Play, Scissors, Share2 } from "lucide-react";
import { Button } from "~/components/ui/button";

export default function FeaturesSection() {
  const features = [
    {
      icon: Scissors,
      title: "AI-Powered Clipping",
      description: "Create viral clips from your long-form content with AI that understands trending moments and viral patterns.",
      image: "/api/placeholder/300/200", // Placeholder for now
    },
    {
      icon: Users,
      title: "Creator Workspace",
      description: "Easily set up a creator account to collaborate and manage creative projects with your team members.",
      image: "/api/placeholder/300/200", // Placeholder for now
    },
    {
      icon: Share2,
      title: "Multi-Platform Export",
      description: "Export your clips in formats optimized for TikTok, Instagram Reels, YouTube Shorts, and other platforms.",
      image: "/api/placeholder/300/200", // Placeholder for now
    },
  ];

  return (
    <section className="relative w-full py-16 sm:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Zap className="h-4 w-4" />
            CHOPP FOR CREATORS
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 max-w-4xl mx-auto leading-tight">
            Scale your creative output and 
            <br />
            business without scaling overhead
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every creator is becoming video-first. chopp helps your brand stay top of mind 
            with AI-powered clip generation that turns hours of content into viral moments.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "easeOut" 
              }}
              className="group"
            >
              <div className="bg-card/50 backdrop-blur-sm border border-border/20 rounded-2xl p-6 hover:bg-card/70 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
                {/* Feature Image/Icon Area */}
                <div className="relative mb-6 rounded-xl overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5 aspect-video flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-primary/10" />
                  <feature.icon className="h-12 w-12 text-primary relative z-10" />
                  
                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary/20 animate-pulse" />
                  <div className="absolute bottom-4 left-4 w-6 h-6 rounded-full bg-primary/30 animate-pulse" style={{ animationDelay: '0.5s' }} />
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Hover indicator */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <div className="flex items-center text-primary text-sm font-medium">
                    Learn more
                    <Play className="h-4 w-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-200" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
