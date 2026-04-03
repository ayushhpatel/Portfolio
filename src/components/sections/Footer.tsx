"use client";

import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Magnetic } from "@/components/magic/Magnetic";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground text-center md:text-left">
          &copy; {new Date().getFullYear()} Ayush Patel. Designed & Built by me.
        </p>
        <div className="flex items-center gap-6">
          <Magnetic>
            <a href="https://linkedin.com/in/ayush0216" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors flex items-center justify-center p-2" aria-label="LinkedIn">
              <LinkedinIcon className="w-5 h-5" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="https://github.com/ayushhpatel" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors flex items-center justify-center p-2" aria-label="GitHub">
              <GithubIcon className="w-5 h-5" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="mailto:ayushp1602@gmail.com" className="text-muted-foreground hover:text-primary transition-colors flex items-center justify-center p-2" aria-label="Email">
              <Mail className="w-5 h-5" />
            </a>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
