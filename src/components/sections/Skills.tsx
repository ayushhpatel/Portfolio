"use client";

import { SectionWrapper } from "@/components/SectionWrapper";
import { Badge } from "@/components/ui/badge";
import Marquee from "@/components/magic/Marquee";

const skillsData = [
  {
    category: "Languages",
    skills: ["Python", "C++", "JavaScript", "TypeScript", "Java 8", "C#", "SQL"],
  },
  {
    category: "Frameworks & Tools",
    skills: [
      "Node.js", "Express.js", "React", "Next.js", "Spring Boot", 
      "Django", "Docker", "Kubernetes", "Git", "Jest", 
      "React Testing Library", "MongoDB", "MySQL"
    ],
  },
  {
    category: "Cloud Services",
    skills: ["AWS Lambda", "API Gateway", "DynamoDB", "Amazon Cognito", "AWS Amplify", "CloudWatch"],
  },
  {
    category: "Libraries",
    skills: ["PyTorch", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
  },
];

// Flatten all skills into a single array for the marquee
const allSkills = skillsData.flatMap(group => group.skills);
const firstRow = allSkills.slice(0, Math.ceil(allSkills.length / 2));
const secondRow = allSkills.slice(Math.ceil(allSkills.length / 2));

export function Skills() {
  return (
    <SectionWrapper id="skills">
      <div className="space-y-12">
        <div className="text-center md:text-left space-y-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">Skills & Technologies</h2>
          <div className="w-16 h-1 bg-primary rounded-full mx-auto md:mx-0"></div>
        </div>

        <div className="relative flex h-[300px] w-full flex-col items-center justify-center overflow-hidden rounded-xl bg-background border border-border/50 shadow-sm">
          <Marquee pauseOnHover className="[--duration:20s]">
            {firstRow.map((skill) => (
              <Badge key={skill} variant="secondary" className="px-6 py-3 font-semibold text-sm shadow-md rounded-xl mx-2 border border-border">
                {skill}
              </Badge>
            ))}
          </Marquee>
          <Marquee reverse pauseOnHover className="[--duration:20s]">
            {secondRow.map((skill) => (
              <Badge key={skill} variant="secondary" className="px-6 py-3 font-semibold text-sm shadow-md rounded-xl mx-2 border border-border">
                {skill}
              </Badge>
            ))}
          </Marquee>
          
          {/* Gradient edges for Smooth Fading out */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background dark:from-background"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background dark:from-background"></div>
        </div>
      </div>
    </SectionWrapper>
  );
}
