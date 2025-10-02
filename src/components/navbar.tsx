"use client";
import React, { useMemo } from "react";
import GlassSurface from "./GlassSurface.navbar";
import ThemeToggle from "./ThemeToggle";

interface NavbarProps {
  logo?: string;
  items?: { label: string; href: string }[];
}

function Navbar({ logo = "Mi Portafolio", items }: NavbarProps) {
  // Memoizar los items para evitar recrearlos en cada render
  const defaultItems = useMemo(
    () =>
      items || [
        { label: "Inicio", href: "#" },
        { label: "Sobre mí", href: "#about" },
        { label: "Proyectos", href: "#projects" },
        { label: "Contacto", href: "#contact" },
      ],
    [items]
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-4 min-h-[86px]">
      <GlassSurface
        width="100%"
        height={70}
        borderRadius={16}
        blur={30}
        opacity={0.7}
        backgroundOpacity={0.2}
        saturation={1.8}
        brightness={100}
        className="px-6"
      >
        <div className="w-full h-[70px] flex items-center justify-between">
          {/* Logo */}
          <div className="text-xl font-bold text-foreground">{logo}</div>

          {/* Navigation Items */}
          <div className="flex items-center gap-6">
            <ul className="hidden md:flex items-center gap-8">
              {defaultItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-foreground hover:text-primary transition-colors duration-200 font-medium"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Theme Toggle */}
            <ThemeToggle />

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
        </div>
      </GlassSurface>
    </nav>
  );
}

export default React.memo(Navbar);
