"use client"

import type React from "react"

import { useState } from "react"



interface HoverCardProps {
  children: React.ReactNode
  className?: string
}

export function HoverCard({ children, className = "" }: HoverCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`transition-all duration-300 ${isHovered ? "shadow-xl -translate-y-2" : "shadow-md"} ${className}`}
    >
      {children}
    </div>
  )
}
