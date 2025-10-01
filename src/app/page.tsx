"use client";
import Image from "next/image";
import SplitTextTitle from "@/components/splitTextTitle";
import TextType from "@/components/textType";
import ProfileCard from "@/components/ProfileCard";
import MagicBento from "@/components/MagicBento";
import AboutMe from "@/components/AboutMe";
import Navbar from "@/components/navbar";

export default function Home() {
  return (
    <div className="font-sans min-h-screen">
      {/* Navbar con efecto Glass */}
      <Navbar logo="Imanol Antonio" />

      {/* Contenido principal con padding para no quedar debajo de la navbar */}
      <div className="pt-24 p-8 pb-20 gap-16 sm:p-20 sm:pt-32 grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen">
        <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
          <SplitTextTitle
            text="Bienvenido a mi portafolio"
            className="text-6xl font-semibold text-center"
            delay={100}
            duration={0.6}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
            onLetterAnimationComplete={() => {}}
          />
          <TextType
            text="Mi nombre es Imanol Antonio"
            typingSpeed={75}
            pauseDuration={1500}
            showCursor={true}
            cursorCharacter="|"
            className="text-6xl font-semibold text-center text-primary"
          />
          <ProfileCard
            name="Imanol A. De la Cruz"
            title="TSU en Desarrollo de Software"
            handle="Draggodeidad"
            status="Online"
            contactText="Contacto"
            avatarUrl="/IMG_5413.jpg"
            showUserInfo={true}
            enableTilt={true}
            enableMobileTilt={false}
            onContactClick={() => console.log("Contact clicked")}
          />
          <AboutMe />
          <MagicBento
            textAutoHide={true}
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}
            enableMagnetism={true}
            clickEffect={true}
            spotlightRadius={300}
            particleCount={12}
            glowColor="132, 0, 255"
          />
        </main>
      </div>
    </div>
  );
}
