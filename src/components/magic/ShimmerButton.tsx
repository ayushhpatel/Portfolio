import React from "react";
import { cn } from "@/lib/utils";

export interface ShimmerButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  shimmerColor?: string;
  shimmerSize?: string;
  borderRadius?: string;
  shimmerDuration?: string;
  background?: string;
}

export const ShimmerButton = React.forwardRef<
  HTMLButtonElement,
  ShimmerButtonProps
>(
  (
    {
      shimmerColor = "#ffffff",
      shimmerSize = "0.1em",
      shimmerDuration = "2s",
      borderRadius = "100px",
      background = "var(--color-primary)",
      className,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        style={
          {
            "--spread": "90deg",
            "--shimmer-color": shimmerColor,
            "--radius": borderRadius,
            "--speed": shimmerDuration,
            "--cut": shimmerSize,
            "--bg": background,
          } as React.CSSProperties
        }
        className={cn(
          "group relative cursor-pointer overflow-hidden whitespace-nowrap px-6 py-4 text-white [background:var(--bg)] [border-radius:var(--radius)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_-12px_rgba(0,0,0,0.5)]",
          "transform-gpu focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background",
          className,
        )}
        ref={ref}
        {...props}
      >
        <div className="absolute inset-0 overflow-visible [container-type:size]">
          <div className="absolute inset-0 h-[100cqh] animate-shimmer-[var(--speed)] [aspect-ratio:1] [border-radius:0] [mask:none]">
            <div className="absolute -inset-full w-auto rotate-0 animate-meteor-[var(--speed)] bg-[conic-gradient(from_0deg,transparent_0_340deg,white_360deg)] opacity-20 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        </div>

        {/* backdrop */}
        <div className="absolute inset-[var(--cut)] rounded-[calc(var(--radius)-var(--cut))] bg-[var(--bg)]" />
        
        {/* shine line transition */}
        <div className="absolute inset-0 overflow-hidden shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] rounded-[var(--radius)]"></div>
        
        <div className="relative z-10 flex items-center justify-center text-sm font-medium">
          {children}
        </div>
      </button>
    );
  },
);

ShimmerButton.displayName = "ShimmerButton";
