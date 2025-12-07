"use client";

import { useEffect } from "react";
import { CheckCircle2 } from "lucide-react";

type ConfirmationScreenProps = {
  onComplete: () => void;
};

export default function ConfirmationScreen({
  onComplete,
}: ConfirmationScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="flex min-h-dvh w-full flex-col items-center justify-center px-6">
      <div className="flex max-w-2xl flex-col items-center gap-8 text-center">
        <div className="animate-in fade-in zoom-in duration-500">
          <CheckCircle2 className="size-24 text-[#16A34A] md:size-32" />
        </div>

        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <h1 className="text-4xl font-bold text-white md:text-5xl">
            Vérification réussie
          </h1>
          <p className="text-xl text-white/90 md:text-2xl">
            Vous allez être redirigé vers votre espace d&apos;opérations.
          </p>
        </div>
      </div>
    </div>
  );
}

