"use client";

import { SectionWrapper } from "@/components/SectionWrapper";
import { Mail, MessageSquare, Send } from "lucide-react";
import { Meteors } from "@/components/magic/Meteors";
import { MagicCard } from "@/components/magic/MagicCard";
import { ShimmerButton } from "@/components/magic/ShimmerButton";

export function Contact() {
  return (
    <SectionWrapper id="contact" className="relative overflow-hidden bg-background">
      {/* Meteor Background */}
      <div className="absolute inset-0 z-0">
        <Meteors number={30} />
      </div>

      <div className="relative z-10 space-y-12 max-w-5xl mx-auto">
        <div className="text-center md:text-left space-y-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">Get in Touch</h2>
          <div className="w-16 h-1 bg-primary rounded-full mx-auto md:mx-0"></div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto md:mx-0">
            Have a question or want to work together? Feel free to reach out and I'll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8 items-start">
          
          <div className="md:col-span-2 space-y-8">
            <div className="flex items-center gap-4 group">
              <div className="p-4 bg-primary/10 rounded-2xl text-primary transition-transform group-hover:scale-110 duration-300">
                <Mail className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Email Me</h3>
                <a href="mailto:ayushp1602@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                  ayushp1602@gmail.com
                </a>
              </div>
            </div>
            
            <div className="flex items-center gap-4 group">
              <div className="p-4 bg-primary/10 rounded-2xl text-primary transition-transform group-hover:scale-110 duration-300">
                <MessageSquare className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Social Media</h3>
                <p className="text-muted-foreground">
                  Find me on <a href="https://linkedin.com/in/ayush0216" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">LinkedIn</a> or <a href="https://github.com/ayushhpatel" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">GitHub</a>.
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <MagicCard className="w-full" gradientOpacity={0.15}>
              <div className="p-8">
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); }}>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium leading-none">Name</label>
                      <input
                        id="name"
                        className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium leading-none">Email</label>
                      <input
                        id="email"
                        type="email"
                        className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium leading-none">Subject</label>
                    <input
                      id="subject"
                      className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder="How can I help you?"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium leading-none">Message</label>
                    <textarea
                      id="message"
                      rows={5}
                      className="flex w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-y"
                      placeholder="Your message here..."
                    />
                  </div>
                  <ShimmerButton type="submit" className="w-full mt-4 flex items-center justify-center gap-2">
                    <span>Send Message</span>
                    <Send className="w-4 h-4 ml-2" />
                  </ShimmerButton>
                </form>
              </div>
            </MagicCard>
          </div>

        </div>
      </div>
    </SectionWrapper>
  );
}
