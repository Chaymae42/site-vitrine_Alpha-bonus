"use client";

import React, { JSX } from "react";

interface StarBorderProps {
  children: React.ReactNode;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  color?: string;
  speed?: string;
}

export default function StarBorder({
  children,
  as: Component = "div",
  className = "",
  color = "#4E6182",
  speed = "4s",
}: StarBorderProps) {
  return (
    <Component
      className={`relative inline-block p-[2px] rounded-lg ${className}`}
      style={{
        background: `linear-gradient(90deg, ${color}, transparent, ${color})`,
        backgroundSize: "200% 200%",
        animation: `borderMove ${speed} linear infinite`,
      }}
    >
      <span
        className="block bg-orange-300  text-center rounded-lg"
        style={{
          padding: "inherit",
        }}
      >
        {children}
      </span>

      <style jsx>{`
        @keyframes borderMove {
          50% {
            background-position: 50% 50%;
          }
          100% {
            background-position: 200% 50%;
          }
        }
      `}</style>
    </Component>
  );
}
