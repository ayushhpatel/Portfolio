"use client";

import { SectionWrapper } from "@/components/SectionWrapper";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { GlareCard } from "@/components/magic/GlareCard";

const projectsData = [
  {
    title: "Serverless Ride Sharing Application",
    tech: ["AWS Lambda", "API Gateway", "DynamoDB", "Amazon Cognito", "React", "Node.js"],
    description: "A highly available serverless ride-sharing platform leveraging comprehensive AWS infrastructure.",
    bullets: [
      "Processes 300+ daily ride requests with 99.9% uptime",
      "Amazon Cognito authentication for 200+ active users",
      "Event-driven architecture minimizing compute costs"
    ],
    github: "https://github.com/",
    live: "https://staging.ddwziy0irnc0t.amplifyapp.com/"
  },
  {
    title: "Helping Hands",
    tech: ["Node.js", "Express.js", "React", "MongoDB", "Leaflet"],
    description: "A full-stack community task-management platform connecting volunteers with local opportunities.",
    bullets: [
      "Supported 500 users and 1,200 task listings with JWT-based role access and parent-approval workflows",
      "Geo-aware search using Leaflet and MongoDB geospatial queries",
      "Gmail OAuth2 notification and approval automation"
    ],
    github: "https://github.com/ayushhpatel/HelpingHands",
    live: "#"
  },
  {
    title: "Signalist Stock Tracker App",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Inngest", "Gemini AI", "MongoDB"],
    description: "Intelligent stock tracking platform with real-time market data and AI-powered insights.",
    bullets: [
      "Integrated Finnhub and TradingView for accurate real-time data feeds",
      "Debounced, cached command palette reducing quote/search requests by 60–75%",
      "Inngest cron jobs for scheduled onboarding and AI-generated market-intelligence emails via Gemini"
    ],
    github: "https://github.com/ayushhpatel/signalist_stock-tracker-app",
    live: "#"
  }
];

export function Projects() {
  return (
    <SectionWrapper id="projects">
      <div className="space-y-12">
        <div className="text-center md:text-left space-y-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">Featured Projects</h2>
          <div className="w-16 h-1 bg-primary rounded-full mx-auto md:mx-0"></div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project, i) => (
            <GlareCard key={i} className="flex flex-col h-full !p-0 overflow-hidden group">
              <div className="p-6 flex flex-col h-[400px]">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-lg transition-transform group-hover:-translate-y-1 group-hover:scale-110 duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                  </div>
                  <div className="flex gap-2 text-muted-foreground z-30">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="GitHub Repository">
                        <GithubIcon className="w-5 h-5" />
                      </a>
                    )}
                    {project.live && project.live !== "#" && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="Live Demo">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-xl font-semibold leading-none tracking-tight mb-2 group-hover:text-primary transition-colors">{project.title}</h3>

                <div className="flex-1 space-y-4 overflow-hidden mb-4">
                  <p className="text-muted-foreground text-sm line-clamp-3">
                    {project.description}
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside marker:text-primary/50">
                    {project.bullets.map((bullet, idx) => (
                      <li key={idx} className="line-clamp-2 leading-relaxed pl-1"><span className="-ml-1">{bullet}</span></li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-border/50 flex flex-wrap gap-2 mt-auto">
                  {project.tech.map(tech => (
                    <Badge key={tech} variant="outline" className="text-[10px] font-medium bg-background/50 backdrop-blur-sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </GlareCard>
          ))}
        </div>

        <div className="flex justify-center pt-8">
          <Button variant="outline" asChild size="lg">
            <a href="https://github.com/ayushhpatel" target="_blank" rel="noopener noreferrer">View More on GitHub</a>
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
}
