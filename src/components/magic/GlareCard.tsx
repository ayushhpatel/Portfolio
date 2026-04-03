"use client";
import { cn } from "@/lib/utils";
import { useRef } from "react";

interface GlareCardProps {
  children: React.ReactNode;
  className?: string;
}

export const GlareCard = ({ children, className }: GlareCardProps) => {
  const isPointerInside = useRef(false);
  const refElement = useRef<HTMLDivElement>(null);
  const state = useRef({
    glare: {
      x: 50,
      y: 50,
    },
    background: {
      x: 50,
      y: 50,
    },
    rotate: {
      x: 0,
      y: 0,
    },
  });

  const updateStyles = () => {
    if (!refElement.current) return;
    const { background, rotate, glare } = state.current;
    refElement.current?.style.setProperty("--m-x", `${glare.x}%`);
    refElement.current?.style.setProperty("--m-y", `${glare.y}%`);
    refElement.current?.style.setProperty("--r-x", `${rotate.x}deg`);
    refElement.current?.style.setProperty("--r-y", `${rotate.y}deg`);
    refElement.current?.style.setProperty("--bg-x", `${background.x}%`);
    refElement.current?.style.setProperty("--bg-y", `${background.y}%`);
  };

  return (
    <div
      style={{
        "--m-x": "50%",
        "--m-y": "50%",
        "--r-x": "0deg",
        "--r-y": "0deg",
        "--bg-x": "50%",
        "--bg-y": "50%",
        "--duration": "300ms",
        "--foil-size": "100%",
        "--opacity": "0",
        "--radius": "12px",
        "--transition": "var(--duration) ease",
      } as any}
      className="relative isolate w-full [perspective:600px] transition-[transform,opacity] duration-[var(--duration)] ease-[ease] will-change-transform"
    >
      <div
        ref={refElement}
        onPointerEnter={() => {
          isPointerInside.current = true;
          if (refElement.current) {
            setTimeout(() => {
              if (isPointerInside.current) {
                refElement.current?.style.setProperty("--duration", "0s");
              }
            }, 300);
          }
        }}
        onPointerLeave={() => {
          isPointerInside.current = false;
          if (refElement.current) {
            refElement.current.style.setProperty("--duration", "300ms");
            refElement.current.style.setProperty("--r-x", `0deg`);
            refElement.current.style.setProperty("--r-y", `0deg`);
            refElement.current.style.setProperty("--opacity", `0`);
          }
        }}
        onPointerMove={(event) => {
          if (!isPointerInside.current || !refElement.current) return;
          const rect = refElement.current.getBoundingClientRect();
          const position = {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
          };
          const percentage = {
            x: (100 / rect.width) * position.x,
            y: (100 / rect.height) * position.y,
          };
          const delta = {
            x: percentage.x - 50,
            y: percentage.y - 50,
          };

          const { background, rotate, glare } = state.current;
          background.x = 50 + percentage.x / 4 - 12.5;
          background.y = 50 + percentage.y / 3 - 16.67;
          rotate.x = -(delta.y / 3.5);
          rotate.y = delta.x / 2;
          glare.x = percentage.x;
          glare.y = percentage.y;

          updateStyles();
          refElement.current.style.setProperty("--opacity", `0.6`);
        }}
        className={cn(
          "relative h-full w-full rounded-[var(--radius)] border border-border/50 bg-card text-card-foreground shadow-[0_0px_20px_-12px_rgba(0,0,0,0.5)] transition-[transform,opacity,box-shadow] duration-[var(--duration)] ease-[ease] will-change-transform [transform:rotateY(var(--r-x))_rotateX(var(--r-y))]",
          className
        )}
      >
        <div className="relative z-10 w-full h-full p-6">
          {children}
        </div>
        
        {/* Glare effect overlay */}
        <div className="pointer-events-none absolute inset-0 z-20 rounded-[var(--radius)] mix-blend-soft-light opacity-[var(--opacity)] transition-opacity duration-[var(--duration)] ease-[ease] will-change-transform [background:radial-gradient(farthest-corner_circle_at_var(--m-x)_var(--m-y),_rgba(255,255,255,0.8)_10%,_rgba(255,255,255,0.65)_20%,_rgba(255,255,255,0)_90%)]" />
      </div>
    </div>
  );
};
