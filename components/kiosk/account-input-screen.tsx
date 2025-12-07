"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Loader2 } from "lucide-react";
import LoadingScreen from "./loading-screen";

type AccountInputScreenProps = {
  onBack: () => void;
  onContinue: (accountNumber: string) => void;
};

type ErrorType = "format" | "notFound" | "server" | null;

export default function AccountInputScreen({
  onBack,
  onContinue,
}: AccountInputScreenProps) {
  const [accountNumber, setAccountNumber] = useState("");
  const [error, setError] = useState<ErrorType>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleNumberClick = (num: string) => {
    if (accountNumber.length < 12) {
      setAccountNumber((prev) => prev + num);
      setError(null);
    }
  };

  const handleDelete = () => {
    setAccountNumber((prev) => prev.slice(0, -1));
    setError(null);
  };

  const handleClear = () => {
    setAccountNumber("");
    setError(null);
  };

  const handleContinue = async () => {
    if (accountNumber.length !== 12) {
      setError("format");
      return;
    }

    setIsVerifying(true);
    
    // Simulation de vérification
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Simulation d'erreur aléatoire pour démo
    const random = Math.random();
    if (random < 0.2) {
      setError("notFound");
      setIsVerifying(false);
    } else if (random < 0.3) {
      setError("server");
      setIsVerifying(false);
    } else {
      setIsVerifying(false);
      onContinue(accountNumber);
    }
  };

  if (isVerifying) {
    return (
      <div className="absolute inset-0 z-50">
        <LoadingScreen message="Vérification de votre compte… Veuillez patienter." />
      </div>
    );
  }

  const isValid = accountNumber.length === 12;

  const getErrorMessage = () => {
    switch (error) {
      case "format":
        return "Numéro de compte invalide. Vérifiez et réessayez.";
      case "notFound":
        return "Ce compte n'a pas été reconnu. Veuillez contacter votre agence ou réessayer.";
      case "server":
        return "Service temporairement indisponible. Nous vous invitons à réessayer.";
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-dvh w-full flex-col px-6 py-12">
      <Button
        variant="ghost"
        onClick={onBack}
        className="mb-8 w-fit text-white hover:bg-white/10"
      >
        <ArrowLeft className="mr-2 size-5" />
        Retour
      </Button>

      <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-8">
        <h2 className="text-center text-3xl font-bold text-white md:text-4xl">
          Veuillez saisir votre numéro de compte BNI
        </h2>

        <div className="w-full space-y-4">
          <div className="relative">
            <Input
              type="text"
              value={accountNumber}
              readOnly
              className="h-20 text-center text-3xl font-mono tracking-widest text-gray-900"
              placeholder="000000000000"
              maxLength={12}
            />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-sm text-gray-500">
              {accountNumber.length} / 12 chiffres
            </div>
          </div>

          {error && (
            <div className="rounded-lg bg-red-500/20 p-4 text-center text-red-200">
              {getErrorMessage()}
            </div>
          )}
        </div>

        {/* Clavier numérique virtuel */}
        <div className="w-full max-w-md space-y-3">
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <Button
                key={num}
                onClick={() => handleNumberClick(num.toString())}
                className="h-16 text-2xl font-semibold bg-white/10 text-white hover:bg-white/20 backdrop-blur-md"
              >
                {num}
              </Button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Button
              onClick={handleClear}
              className="h-16 bg-white/10 text-white hover:bg-white/20 backdrop-blur-md"
            >
              Effacer
            </Button>
            <Button
              onClick={() => handleNumberClick("0")}
              className="h-16 text-2xl font-semibold bg-white/10 text-white hover:bg-white/20 backdrop-blur-md"
            >
              0
            </Button>
            <Button
              onClick={handleDelete}
              className="h-16 bg-white/10 text-white hover:bg-white/20 backdrop-blur-md"
            >
              ⌫
            </Button>
          </div>
        </div>

        <Button
          onClick={handleContinue}
          disabled={!isValid}
          size="lg"
          className="h-16 w-full max-w-md rounded-lg bg-[#16A34A] text-lg font-semibold text-white hover:bg-[#15803D] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
        >
          Continuer
        </Button>
      </div>
    </div>
  );
}

