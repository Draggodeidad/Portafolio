"use client";
import React, { useMemo } from "react";
import LogoLoop from "@/components/LogoLoop";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiJavascript,
  SiSupabase,
  SiExpo,
  SiExpress,
  SiDocker,
  SiMysql,
  SiMongodb,
} from "react-icons/si";

function Specialties() {
  // Memoizar los logos para evitar recrearlos en cada render
  const techLogos = useMemo(
    () => [
      { node: <SiReact />, title: "React", href: "https://react.dev" },
      { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
      {
        node: <SiTypescript />,
        title: "TypeScript",
        href: "https://www.typescriptlang.org",
      },
      {
        node: <SiTailwindcss />,
        title: "Tailwind CSS",
        href: "https://tailwindcss.com",
      },
      {
        node: <SiJavascript />,
        title: "JavaScript",
        href: "https://www.javascript.com",
      },
      {
        node: <SiSupabase />,
        title: "Supabase",
        href: "https://supabase.com",
      },
      {
        node: <SiExpo />,
        title: "Expo",
        href: "https://expo.dev",
      },
      {
        node: <SiExpress />,
        title: "Express",
        href: "https://expressjs.com",
      },
      {
        node: <SiDocker />,
        title: "Docker",
        href: "https://www.docker.com",
      },
      {
        node: <SiMysql />,
        title: "MySQL",
        href: "https://www.mysql.com",
      },
      {
        node: <SiMongodb />,
        title: "MongoDB",
        href: "https://www.mongodb.com",
      },
    ],
    []
  );
  return (
    <div className="w-full min-h-[350px]">
      <h1 className="text-3xl font-bold mb-4">Mis especialidades</h1>
      <div className="h-[200px] relative overflow-hidden">
        <LogoLoop
          logos={techLogos}
          speed={100}
          direction="left"
          logoHeight={50}
          gap={40}
          pauseOnHover
          scaleOnHover
          fadeOut
          fadeOutColor="#ffffff"
          ariaLabel="Technology partners"
        />
      </div>
      <p className="mt-4 text-base leading-relaxed">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Non quod
        explicabo tempora repellendus voluptatibus odit nisi dolor sapiente quo
        quae, rem eaque, ab aliquid id corporis nihil suscipit sit totam?
      </p>
    </div>
  );
}

export default React.memo(Specialties);
