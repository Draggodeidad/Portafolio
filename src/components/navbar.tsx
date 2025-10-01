"use client";
import React from "react";
import GlassSurface from "./GlassSurface.navbar";

interface NavbarProps {
  logo?: string;
  items?: { label: string; href: string }[];
}

export default function Navbar({ logo = "Mi Portafolio", items }: NavbarProps) {
  const defaultItems = items || [
    { label: "Inicio", href: "#" },
    { label: "Sobre mí", href: "#about" },
    { label: "Proyectos", href: "#projects" },
    { label: "Contacto", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-4">
      <GlassSurface
        width="100%"
        height={70}
        borderRadius={16}
        blur={12}
        opacity={0.7}
        backgroundOpacity={0.3}
        saturation={1.5}
        brightness={95}
        className="px-6"
      >
        <div className="w-full flex items-center justify-between">
          {/* Logo */}
          <div className="text-xl font-bold text-foreground">{logo}</div>

          {/* Navigation Items */}
          <ul className="hidden md:flex items-center gap-8">
            {defaultItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  className="text-foreground hover:text-primary transition-colors duration-200 font-medium"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-foreground">
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </GlassSurface>
    </nav>
  );
}
