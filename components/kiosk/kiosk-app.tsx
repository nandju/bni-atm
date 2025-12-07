"use client";

import { useState } from "react";
import BackgroundWrapper from "@/components/background-wrapper";
import WelcomeScreen from "./welcome-screen";
import AccountInputScreen from "./account-input-screen";
import OTPVerificationScreen from "./otp-verification-screen";
import ConfirmationScreen from "./confirmation-screen";
import MainMenuScreen from "./main-menu-screen";

type Screen = 
  | "welcome"
  | "account-input"
  | "otp-verification"
  | "confirmation"
  | "main-menu";

export default function KioskApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("welcome");
  const [accountNumber, setAccountNumber] = useState("");
  const [isInitializing, setIsInitializing] = useState(true);

  // Les pages de chargement n'ont pas de background
  const showBackground = !["loading"].includes(currentScreen);

  const handleStart = () => {
    setCurrentScreen("account-input");
  };

  const handleAccountContinue = (account: string) => {
    setAccountNumber(account);
    setCurrentScreen("otp-verification");
  };

  const handleOTPVerify = (otp: string) => {
    setCurrentScreen("confirmation");
  };

  const handleConfirmationComplete = () => {
    setCurrentScreen("main-menu");
  };

  const handleBack = () => {
    if (currentScreen === "account-input") {
      setCurrentScreen("welcome");
    } else if (currentScreen === "otp-verification") {
      setCurrentScreen("account-input");
    } else if (currentScreen === "main-menu") {
      setCurrentScreen("welcome");
    }
  };

  const handleOperationSelect = (operation: string) => {
    // Ici vous pouvez gérer la sélection d'opération
    console.log("Operation selected:", operation);
    // Pour l'instant, on reste sur le menu principal
  };

  return (
    <BackgroundWrapper showBackground={showBackground}>
      {currentScreen === "welcome" && (
        <WelcomeScreen 
          onStart={handleStart} 
          isInitializing={isInitializing}
        />
      )}
      {currentScreen === "account-input" && (
        <AccountInputScreen
          onBack={handleBack}
          onContinue={handleAccountContinue}
        />
      )}
      {currentScreen === "otp-verification" && (
        <OTPVerificationScreen
          onBack={handleBack}
          onVerify={handleOTPVerify}
        />
      )}
      {currentScreen === "confirmation" && (
        <ConfirmationScreen onComplete={handleConfirmationComplete} />
      )}
      {currentScreen === "main-menu" && (
        <MainMenuScreen
          onBack={handleBack}
          onSelectOperation={handleOperationSelect}
        />
      )}
    </BackgroundWrapper>
  );
}

