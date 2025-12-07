"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
type WelcomeScreenProps = {
  onStart: () => void;
  isInitializing?: boolean;
};

export default function WelcomeScreen({ 
  onStart, 
  isInitializing = false 
}: WelcomeScreenProps) {
  const [isReady, setIsReady] = useState(!isInitializing);

  useEffect(() => {
    if (isInitializing) {
      const timer = setTimeout(() => {
        setIsReady(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isInitializing]);

  if (!isReady) {
    return (
      <div className="absolute inset-0 z-50 flex min-h-dvh w-full flex-col items-center justify-center bg-white px-6">
        <div className="flex flex-col items-center gap-6">
          <div className="size-16 animate-spin rounded-full border-4 border-[#16A34A] border-t-transparent" />
          <p className="text-lg font-medium text-gray-900">
            Merci de patienter, initialisation en cours…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh w-full flex-col items-center justify-center px-6">
      <div className="flex max-w-2xl flex-col items-center gap-8 text-center">
        {/* Logo BNI */}
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/10 backdrop-blur-md overflow-hidden">
          <Image 
            width={48}
            height={48}
            src="/logo_bni.jpg" 
            alt="Logo BNI" 
            className="object-contain"
          />
        </div>


        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-white md:text-6xl lg:text-7xl">
            Bienvenue à la BNI
          </h1>
          <p className="text-xl text-white/90 md:text-2xl">
            Touchez l&apos;écran pour commencer votre opération
          </p>
        </div>

        <Button
          onClick={onStart}
          size="lg"
          className="h-16 w-full max-w-md rounded-lg bg-[#16A34A] text-lg font-semibold text-white hover:bg-[#15803D] transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          Commencer
        </Button>
      </div>
    </div>
  );
}

