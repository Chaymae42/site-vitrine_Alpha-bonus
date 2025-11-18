"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
import type { StaticImageData } from "next/image";

type Item = { label: string; href: string };

interface PillNavProps {
  logo?: string | StaticImageData;
  logoAlt?: string;
  items?: Item[];
  activeHref?: string;
  className?: string;
  baseColor?: string;
  pillColor?: string;
  hoveredPillTextColor?: string;
  pillTextColor?: string;
  ease?: string;
}

export default function PillNav({
  logo,
  logoAlt = "Logo",
  items = [
    { label: "Accueil", href: "#accueil" },
    { label: "À propos", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Alpha Bonus Lab", href: "#abl" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ],
  activeHref,
  className = "",
  baseColor = "#E9550C",
  pillColor = "#ffffff",
  hoveredPillTextColor = "#ffffff",
  pillTextColor = "#E9550C",
}: PillNavProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [active, setActive] = useState<string>(activeHref ?? items[0].href);



  // CLICK handler (scroll or route)
  const handleClick = (href: string) => {
    setActive(href);
    if (href.startsWith("#")) {
      const id = href.slice(1);
      const el = document.getElementById(id);
      if (el) {
        // if header is fixed and you need offset, compute it here:
        const headerOffset = 72; // adjust if necessary (navbar height)
        const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    } else {
      router.push(href);
    }
  };

  // OBSERVER: update active while scrolling
  useEffect(() => {
    const sectionIds = items
      .map((it) => (it.href.startsWith("#") ? it.href.slice(1) : null))
      .filter(Boolean) as string[];

    if (sectionIds.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // sort entries by intersectionRatio to prefer the most visible
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const href = `#${id}`;
            setActive(href);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -40% 0px", // consider section active when its top ~60% into viewport
        threshold: [0.25, 0.5, 0.75],
      }
    );

    // observe each section element
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, [items]);

  // Ne pas afficher la navbar sur les pages /services
  if (pathname?.startsWith("/services")) {
    return null;
  }

  return (
    <nav className={`flex items-center justify-center gap-4 ${className}`}>
      {logo && (
        <div className="flex-shrink-0 flex items-center gap-3">
          <Image src={logo} alt={logoAlt} width={100} height={100} className="object-contain" />
        </div>
      )}

      <ul className="flex gap-4 relative items-center justify-center">
        {items.map((item) => {
          const isActive = active === item.href;
          return (
            <li key={item.href} className="relative">
              <button
                onClick={() => handleClick(item.href)}
                className="relative z-20 px-4 py-2 rounded-full font-medium"
                style={{ color: isActive ? pillTextColor : baseColor }}
                aria-current={isActive ? "page" : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="pill"
                    className="absolute inset-0 rounded-full -z-10"
                    style={{ background: pillColor }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                )}
                <span className="relative z-30">{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
