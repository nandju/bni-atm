"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { ArrowLeft, Loader2 } from "lucide-react";
import LoadingScreen from "./loading-screen";

type OTPVerificationScreenProps = {
  onBack: () => void;
  onVerify: (otp: string) => void;
  phoneNumber?: string;
};

export default function OTPVerificationScreen({
  onBack,
  onVerify,
  phoneNumber = "06XXXXXXXX",
}: OTPVerificationScreenProps) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [isVerifying, setIsVerifying] = useState(false);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [timeLeft]);

  const handleVerify = async () => {
    if (otp.length !== 6) return;

    setIsVerifying(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Simulation de vérification
    if (otp === "123456") {
      setIsVerifying(false);
      onVerify(otp);
    } else {
      setIsVerifying(false);
      setError(true);
      setAttempts((prev) => prev + 1);
      setOtp("");
      
      if (attempts >= 2) {
        // Trop de tentatives
        setError(true);
      }
    }
  };

  const handleResend = () => {
    setTimeLeft(45);
    setCanResend(false);
    setOtp("");
    setError(false);
    // Logique d'envoi de code ici
  };

  if (isVerifying) {
    return (
      <div className="absolute inset-0 z-50">
        <LoadingScreen message="Validation de votre code de sécurité…" />
      </div>
    );
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const getErrorMessage = () => {
    if (attempts >= 3) {
      return "Nombre de tentatives dépassé. Veuillez demander un nouveau code.";
    }
    if (error) {
      return "Le code saisi est incorrect.";
    }
    return null;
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
        <div className="space-y-4 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Vérification OTP
          </h2>
          <p className="text-lg text-white/90">
            Un code de sécurité a été envoyé à votre numéro enregistré.
          </p>
          <p className="text-base font-medium text-white/80">
            {phoneNumber}
          </p>
        </div>

        <div className="w-full space-y-6">
          <div className="flex justify-center">
            <InputOTP
              maxLength={6}
              value={otp}
              onChange={setOtp}
              className="gap-4"
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} className="h-16 w-16 text-2xl border-2 border-white/30 bg-white/10 text-white" />
                <InputOTPSlot index={1} className="h-16 w-16 text-2xl border-2 border-white/30 bg-white/10 text-white" />
                <InputOTPSlot index={2} className="h-16 w-16 text-2xl border-2 border-white/30 bg-white/10 text-white" />
                <InputOTPSlot index={3} className="h-16 w-16 text-2xl border-2 border-white/30 bg-white/10 text-white" />
                <InputOTPSlot index={4} className="h-16 w-16 text-2xl border-2 border-white/30 bg-white/10 text-white" />
                <InputOTPSlot index={5} className="h-16 w-16 text-2xl border-2 border-white/30 bg-white/10 text-white" />
              </InputOTPGroup>
            </InputOTP>
          </div>

          {getErrorMessage() && (
            <div className="rounded-lg bg-red-500/20 p-4 text-center text-red-200">
              {getErrorMessage()}
            </div>
          )}

          <div className="flex items-center justify-center gap-4">
            <p className="text-white/80">
              Renvoyer le code dans : <span className="font-bold">{formatTime(timeLeft)}</span>
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Button
              onClick={handleResend}
              disabled={!canResend}
              variant="outline"
              className="h-12 border-white/30 bg-white/10 text-white hover:bg-white/20 disabled:opacity-50"
            >
              Renvoyer le code
            </Button>
          </div>
        </div>

        <Button
          onClick={handleVerify}
          disabled={otp.length !== 6 || attempts >= 3}
          size="lg"
          className="h-16 w-full max-w-md rounded-lg bg-[#16A34A] text-lg font-semibold text-white hover:bg-[#15803D] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
        >
          Vérifier
        </Button>
      </div>
    </div>
  );
}

