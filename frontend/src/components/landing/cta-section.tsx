"use client";

import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Link, Upload } from "lucide-react";

export default function CtaSection() {
  const [videoUrl, setVideoUrl] = useState("");
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  return (
    <>
      {/* Sticky input at bottom - only visible when not in view */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ 
          y: isInView ? 100 : 0, 
          opacity: isInView ? 0 : 1 
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-lg px-4"
      >
        <div className="bg-card/90 backdrop-blur-xl border border-border/20 rounded-full p-3 shadow-2xl">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Link className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="url"
                placeholder="Drop a video link"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                className="pl-12 h-12 text-base bg-background/50 border-border/20 rounded-full"
              />
            </div>
            <Button 
              size="lg" 
              className="h-12 px-6 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg hover:shadow-primary/25 transition-all duration-200 rounded-full"
            >
              Get free clips
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Main CTA Section */}
      <motion.section
        ref={sectionRef}
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-full mx-auto px-4 py-16 sm:py-24 flex flex-col justify-center items-center overflow-hidden"
        id="get-started"
      >
        {/* Amazing Gradient Background */}
        
        
        <div className="relative w-full max-w-7xl z-10">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ 
              scale: isInView ? 1 : 0.9, 
              opacity: isInView ? 1 : 0 
            }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gradient-to-br from-card/90 to-card/60 backdrop-blur-xl border border-border/30 rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden"
          >
            {/* Card inner gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 rounded-3xl" />
            <div className="relative z-10">
              <div className="text-center space-y-8">
                <motion.h2
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ 
                    y: isInView ? 0 : 20, 
                    opacity: isInView ? 1 : 0 
                  }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground"
                >
                  Get started with chopp
                </motion.h2>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ 
                    y: isInView ? 0 : 20, 
                    opacity: isInView ? 1 : 0 
                  }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto"
                >
                  <div className="relative flex-1">
                    <Link className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      type="url"
                      placeholder="Drop a video link"
                      value={videoUrl}
                      onChange={(e) => setVideoUrl(e.target.value)}
                      className="pl-12 h-12 text-base bg-background/50 border-border/20 rounded-full"
                    />
                  </div>
                  <Button 
                    size="lg" 
                    className="h-12 px-8 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg hover:shadow-primary/25 transition-all duration-200 rounded-full"
                  >
                    Get free clips
                  </Button>
                </motion.div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ 
                    y: isInView ? 0 : 20, 
                    opacity: isInView ? 1 : 0 
                  }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground"
                >
                  <div className="flex items-center gap-2">
                    <Upload className="h-4 w-4" />
                    <span>Or upload a file</span>
                  </div>
                  <div className="hidden sm:block w-px h-4 bg-border/20" />
                  <span>No credit card required</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}
