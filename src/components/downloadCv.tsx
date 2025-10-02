"use client";
import React from "react";
import { Download } from "lucide-react";

interface DownloadCvProps {
  cvUrl?: string;
}

function DownloadCv({ cvUrl = "/cv.pdf" }: DownloadCvProps) {
  const handleDownload = () => {
    // Crear un enlace temporal y hacer click en él
    const link = document.createElement("a");
    link.href = cvUrl;
    link.download = "CV_Imanol_Antonio.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      onClick={handleDownload}
      className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 
                 px-6 sm:px-8 py-3 sm:py-4 
                 text-sm sm:text-base md:text-lg font-semibold
                 text-white
                 rounded-lg sm:rounded-xl
                 transition-all duration-300 ease-out
                 hover:scale-105 active:scale-95
                 overflow-hidden
                 border-2"
      style={{
        backgroundColor: "rgba(132, 0, 255, 0.9)",
        borderColor: "rgba(132, 0, 255, 0.8)",
        boxShadow:
          "0 4px 20px rgba(132, 0, 255, 0.3), 0 0 30px rgba(132, 0, 255, 0.2)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(132, 0, 255, 1)";
        e.currentTarget.style.boxShadow =
          "0 6px 30px rgba(132, 0, 255, 0.5), 0 0 50px rgba(132, 0, 255, 0.3)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(132, 0, 255, 0.9)";
        e.currentTarget.style.boxShadow =
          "0 4px 20px rgba(132, 0, 255, 0.3), 0 0 30px rgba(132, 0, 255, 0.2)";
      }}
    >
      {/* Efecto de brillo animado */}
      <span
        className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent 
                       transform -skew-x-12 -translate-x-full 
                       group-hover:translate-x-full transition-transform duration-1000"
      />

      {/* Contenido del botón */}
      <Download className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 group-hover:animate-bounce" />
      <span className="relative z-10">Descargar CV</span>
    </button>
  );
}

export default DownloadCv;
