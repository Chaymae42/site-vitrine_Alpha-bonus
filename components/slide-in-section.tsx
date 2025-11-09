"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"

interface SlideInSectionProps {
  children: React.ReactNode
  direction?: "left" | "right"
  className?: string
}

export function SlideInSection({ children, direction = "left", className = "" }: SlideInSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])

  const translateClass = direction === "left" ? "translate-x-0" : "-translate-x-0"
  const initialTranslate = direction === "left" ? "-translate-x-10" : "translate-x-10"

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ${
        isVisible ? `opacity-100 ${translateClass}` : `opacity-0 ${initialTranslate}`
      } ${className}`}
    >
      {children}
    </div>
  )
}
