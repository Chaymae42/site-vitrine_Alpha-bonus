"use client";

import React, { JSX } from "react";

type StarBorderProps = {
  as?: keyof JSX.IntrinsicElements;
  color?: string;
  speed?: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
} & Record<string, unknown>; // accepte tous les autres props (onClick, aria-*, etc.)

export default function StarBorder({
  as = "button",
  color = "#4E6182",
  speed = "4s",
  className = "",
  style,
  children,
  ...rest
}: StarBorderProps) {
  const Component: React.ElementType = as;

  const mergedStyle: React.CSSProperties = {
    background: `linear-gradient(90deg, ${color}, rgba(255,255,255,0.05), ${color})`,
    backgroundSize: "200% 200%",
    animation: `borderMove ${speed} linear infinite`,
    ...style,
  };

  return (
    <Component
      {...rest}
      className={`relative inline-block p-[2px] rounded-lg ${className}`}
      style={mergedStyle}
    >
      <div className="relative z-10 inline-flex items-center justify-center rounded-md bg-transparent px-4 py-2">
        {children}
      </div>

      <style jsx>{`
        @keyframes borderMove {
          0% {
            background-position: 0% 50%;
          }
          100% {
            background-position: 100% 50%;
          }
        }
      `}</style>
    </Component>
  );
}
