"use client";

import { SectionWrapper } from "@/components/SectionWrapper";
import { Timeline } from "@/components/magic/Timeline";

const experienceData = [
  {
    title: [
      "Jan 2023", "Feb 2023", "Mar 2023", "Apr 2023", 
      "May 2023", "Jun 2023", "Jul 2023", "Aug 2023", 
      "Sep 2023", "Oct 2023", "Nov 2023"
    ],
    content: (
      <div>
        <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
          Software Engineer
        </h3>
        <p className="text-primary font-semibold mb-4">GreenDumbells</p>
        <ul className="space-y-3 text-muted-foreground list-disc list-inside marker:text-primary/50">
          <li className="text-base leading-relaxed pl-1">
             <span className="-ml-1">Built and shipped 10+ RESTful APIs in Node.js and Express.js, improving response time by 12% and supporting 2,000+ concurrent users.</span>
          </li>
          <li className="text-base leading-relaxed pl-1">
             <span className="-ml-1">Improved frontend performance for 10,000+ daily active users by optimizing React components, lazy loading, and Redux flows, reducing page load time by 35%.</span>
          </li>
          <li className="text-base leading-relaxed pl-1">
             <span className="-ml-1">Established automated unit and integration testing with Jest and React Testing Library, increasing code coverage by 40% and lowering critical post-deployment bugs by 25%.</span>
          </li>
        </ul>
      </div>
    ),
  },
  {
    title: ["Dec 2023", "Jan 2024", "Feb 2024", "Mar 2024"],
    content: (
      <div>
        <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
          Research and Development Intern
        </h3>
        <p className="text-primary font-semibold mb-4">Indian Space Research Organization</p>
        <ul className="space-y-3 text-muted-foreground list-disc list-inside marker:text-primary/50">
          <li className="text-base leading-relaxed pl-1">
             <span className="-ml-1">Built PyTorch-based deep learning pipelines for NDVI interpolation from cloud-affected satellite imagery, improving yield-model accuracy by 17%.</span>
          </li>
          <li className="text-base leading-relaxed pl-1">
             <span className="-ml-1">Automated crop-classification workflows over 50,000+ hectares, cutting processing time by 75% while maintaining 90% precision across 8 major crop types.</span>
          </li>
          <li className="text-base leading-relaxed pl-1">
             <span className="-ml-1">Optimized data processing with cross-functional team, reducing runtime from 6 hours to 1.5 hours.</span>
          </li>
        </ul>
      </div>
    ),
  },
];

export function Experience() {
  return (
    <SectionWrapper id="experience" className="bg-background pt-20">
      <div className="space-y-4">
        <div className="text-center md:text-left space-y-4 max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">Work Experience</h2>
          <div className="w-16 h-1 bg-primary rounded-full mx-auto md:mx-0"></div>
        </div>

        <Timeline data={experienceData} />
      </div>
    </SectionWrapper>
  );
}

