"use client";

import { SectionWrapper } from "@/components/SectionWrapper";
import { GraduationCap, MapPin, Calendar, Code, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function About() {
  return (
    <SectionWrapper id="about" className="bg-muted/10 pt-20">
      <div className="space-y-12">
        <div className="text-center md:text-left space-y-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">About Me</h2>
          <div className="w-16 h-1 bg-primary rounded-full mx-auto md:mx-0"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto md:auto-rows-[250px]">
          
          {/* Main Bio Card (Takes up 2 columns) */}
          <Card className="col-span-1 md:col-span-2 row-span-1 md:row-span-2 border-none shadow-md hover:shadow-xl transition-all duration-300 bg-card overflow-hidden group">
            <CardContent className="p-8 md:p-10 h-full flex flex-col justify-center space-y-6 relative">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-500 pointer-events-none">
                <Code className="w-32 h-32" />
              </div>
              <h3 className="text-2xl font-bold text-primary flex items-center gap-2">
                <Sparkles className="w-6 h-6" /> Who I Am
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed relative z-10">
                I am a driven software engineer and computer science graduate student with a passion for
                full-stack engineering, cloud systems, and applied machine learning.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed relative z-10">
                I specialize in building scalable web applications and optimizing complex data pipelines. My work
                history encompasses everything from crafting seamless user interfaces using React and Next.js, to
                architecting resilient RESTful APIs in Node.js and scaling cloud infrastructure.
              </p>
            </CardContent>
          </Card>

          {/* Location Card */}
          <Card className="col-span-1 border-none shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden group bg-card">
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardContent className="p-8 h-full flex flex-col items-center justify-center text-center space-y-4 relative z-10">
              <div className="p-4 bg-primary/10 rounded-full text-primary group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-500">
                <MapPin className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-1">Houston, TX</h4>
                <p className="text-sm text-muted-foreground">Current Base</p>
              </div>
            </CardContent>
          </Card>

          {/* Education Card 1: UH */}
          <Card className="col-span-1 border-none shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden group bg-card">
            <CardContent className="p-6 h-full flex flex-col justify-between relative z-10">
               <div>
                 <div className="p-2 w-fit bg-primary/10 rounded-lg text-primary mb-4">
                   <GraduationCap className="w-5 h-5" />
                 </div>
                 <h4 className="text-lg font-bold leading-tight">University of Houston</h4>
                 <p className="text-sm font-medium text-muted-foreground mt-1">MS, Computer Science</p>
               </div>
               <div className="flex items-center gap-2 text-xs text-muted-foreground mt-4 font-semibold p-2 bg-muted/50 rounded-md w-fit">
                 <Calendar className="w-3 h-3" /> Aug 2024 – May 2026
               </div>
               {/* Decorative structural background */}
               <div className="absolute -bottom-8 -right-8 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                 <GraduationCap className="w-32 h-32" />
               </div>
            </CardContent>
          </Card>

          {/* Education Card 2: DDU */}
          <Card className="col-span-1 md:col-span-2 border-none shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden group bg-card">
            <CardContent className="p-6 h-full flex flex-col sm:flex-row justify-between items-start sm:items-center relative z-10 gap-4">
               <div>
                 <div className="flex items-center gap-3 mb-2">
                   <div className="p-2 bg-primary/10 rounded-lg text-primary">
                     <GraduationCap className="w-5 h-5" />
                   </div>
                   <h4 className="text-lg font-bold leading-tight">Dharmsinh Desai University</h4>
                 </div>
                 <p className="text-md font-medium text-muted-foreground sm:pl-11">BTech, Computer Engineering</p>
               </div>
               <div className="flex items-center gap-2 text-sm text-muted-foreground font-semibold p-2 bg-muted/50 rounded-md shrink-0 sm:self-center">
                 <Calendar className="w-4 h-4" /> Aug 2020 – May 2024
               </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </SectionWrapper>
  );
}
