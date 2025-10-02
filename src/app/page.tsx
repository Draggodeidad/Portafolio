"use client";
import React, { Suspense, lazy } from "react";
import Navbar from "@/components/navbar";
import ProfileCard from "@/components/ProfileCard";
import LiquidEther from "@/components/LiquidEther";

// Solo lazy loading para componentes no críticos (below the fold)
const SplitTextTitle = lazy(() => import("@/components/splitTextTitle"));
const TextType = lazy(() => import("@/components/textType"));
const AboutMe = lazy(() => import("@/components/AboutMe"));
const Specialties = lazy(() => import("@/components/specialties"));
const MagicBento = lazy(() => import("@/components/MagicBento"));
const DownloadCv = lazy(() => import("@/components/downloadCv"));

// Componentes de carga con dimensiones específicas para evitar CLS
const TitleFallback = () => (
  <div className="h-[72px] w-full max-w-[800px] flex items-center justify-center">
    <div className="h-12 w-3/4 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse" />
  </div>
);

const TextTypeFallback = () => (
  <div className="h-[72px] w-full max-w-[600px] flex items-center justify-center">
    <div className="h-12 w-2/3 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse" />
  </div>
);

const AboutMeFallback = () => (
  <div className="w-full min-h-[150px] flex flex-col gap-4">
    <div className="h-8 w-32 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
    <div className="h-20 w-full bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
  </div>
);

const SpecialtiesFallback = () => (
  <div className="w-full min-h-[350px] flex flex-col gap-4">
    <div className="h-8 w-48 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
    <div className="h-[200px] w-full bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse" />
    <div className="h-20 w-full bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
  </div>
);

const MagicBentoFallback = () => (
  <div className="w-full min-h-[400px] flex items-center justify-center">
    <div className="w-full h-96 bg-gray-200 dark:bg-gray-800 rounded-2xl animate-pulse" />
  </div>
);

export default function Home() {
  return (
    <div className="font-sans min-h-screen relative">
      {/* LiquidEther como background fijo */}
      <div className="fixed inset-0 z-0 pointer-events-auto">
        <LiquidEther
          colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
          mouseForce={20}
          cursorSize={100}
          isViscous={false}
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>

      {/* Navbar con efecto Glass - z-50 ya está definido en el componente */}
      <Navbar logo="Imanol Antonio" />

      {/* Contenido principal con padding para no quedar debajo de la navbar */}
      <div className="relative z-10 pt-24 p-8 pb-20 gap-16 sm:p-20 sm:pt-32 grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen">
        <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start w-full max-w-7xl">
          <Suspense fallback={<TitleFallback />}>
            <SplitTextTitle
              text="Bienvenido a mi portafolio"
              className="text-6xl font-bold text-center"
              delay={0}
              duration={0.3}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 10 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="center"
              onLetterAnimationComplete={() => {}}
            />
          </Suspense>

          <Suspense fallback={<TextTypeFallback />}>
            <TextType
              text="Mi nombre es Imanol Antonio"
              typingSpeed={30}
              pauseDuration={500}
              showCursor={true}
              cursorCharacter="|"
              className="text-6xl font-semibold text-center text-primary"
            />
          </Suspense>

          {/* ProfileCard sin Suspense para carga inmediata (LCP crítico) */}
          <ProfileCard
            name="Imanol A. De la Cruz"
            title="TSU en Desarrollo de Software"
            handle="Draggodeidad"
            status="Online"
            contactText="Contacto"
            avatarUrl="/IMG_5413.webp"
            showUserInfo={true}
            enableTilt={false}
            enableMobileTilt={false}
          />

          <Suspense fallback={<AboutMeFallback />}>
            <AboutMe />
          </Suspense>

          <Suspense fallback={<SpecialtiesFallback />}>
            <Specialties />
          </Suspense>

          <Suspense fallback={<MagicBentoFallback />}>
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
          </Suspense>
          <DownloadCv />
        </main>
      </div>
    </div>
  );
}
