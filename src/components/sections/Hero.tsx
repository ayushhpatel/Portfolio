"use client";

import { motion } from "framer-motion";
import { Mail, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { AuroraBackground } from "@/components/magic/AuroraBackground";
import { TextGenerateEffect } from "@/components/magic/TextGenerateEffect";

export function Hero() {
  return (
    <AuroraBackground id="hero">
      <div className="container mx-auto px-4 md:px-6 flex flex-col items-center justify-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6 text-center"
        >
          {/* Optional: Add abstract visual/avatar here later */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative mx-auto w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-tr from-primary to-accent mb-8 shadow-xl flex items-center justify-center cursor-default"
          >
            <span className="text-3xl sm:text-4xl font-bold text-primary-foreground tracking-tighter">
              AP
            </span>
          </motion.div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Ayush Patel
          </h1>
          
          <div className="mx-auto max-w-[700px]">
             <TextGenerateEffect words="Software Engineer • Full-Stack Developer • CS Grad Student" className="text-lg md:text-xl text-primary" />
          </div>
          
          <p className="mx-auto max-w-[600px] text-base text-muted-foreground md:text-lg">
            Software engineer and computer science graduate student building scalable web applications, cloud systems, and ML-powered solutions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button asChild size="lg" className="w-full sm:w-auto h-12 px-8">
              <a href="#projects">View Projects</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto h-12 px-8">
              <a href="#contact">Contact Me</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto h-12 px-8 gap-2">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <FileText className="w-4 h-4" />Resume
              </a>
            </Button>
          </div>

          <div className="flex items-center justify-center gap-4 pt-8">
            <Button asChild variant="ghost" size="icon" className="rounded-full w-12 h-12 hover:bg-primary/20">
              <a href="https://linkedin.com/in/ayush0216" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedinIcon className="w-5 h-5" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon" className="rounded-full w-12 h-12 hover:bg-primary/20">
              <a href="https://github.com/ayushhpatel" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GithubIcon className="w-5 h-5" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon" className="rounded-full w-12 h-12 hover:bg-primary/20">
              <a href="mailto:ayushp1602@gmail.com" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </AuroraBackground>
  );
}

