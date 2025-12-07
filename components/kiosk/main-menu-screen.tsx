"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  Wallet, 
  ArrowLeft, 
  ArrowLeftRight,
  FileText, 
  Settings, 
  HelpCircle,
  CreditCard,
  TrendingUp
} from "lucide-react";
import LoadingScreen from "./loading-screen";

type MainMenuScreenProps = {
  onBack?: () => void;
  onSelectOperation: (operation: string) => void;
};

type Operation = {
  id: string;
  label: string;
  icon: React.ReactNode;
  category: "transactions" | "information" | "settings" | "assistance";
};

const operations: Operation[] = [
  {
    id: "balance",
    label: "Consultation de solde",
    icon: <Wallet className="size-8" />,
    category: "transactions",
  },
  {
    id: "transactions",
    label: "Historique des transactions",
    icon: <ArrowLeftRight className="size-8" />,
    category: "transactions",
  },
  {
    id: "transfer",
    label: "Virement",
    icon: <CreditCard className="size-8" />,
    category: "transactions",
  },
  {
    id: "statements",
    label: "Relevés de compte",
    icon: <FileText className="size-8" />,
    category: "information",
  },
  {
    id: "analytics",
    label: "Statistiques",
    icon: <TrendingUp className="size-8" />,
    category: "information",
  },
  {
    id: "settings",
    label: "Paramètres",
    icon: <Settings className="size-8" />,
    category: "settings",
  },
  {
    id: "help",
    label: "Assistance",
    icon: <HelpCircle className="size-8" />,
    category: "assistance",
  },
];

export default function MainMenuScreen({
  onBack,
  onSelectOperation,
}: MainMenuScreenProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedOperation, setSelectedOperation] = useState<string | null>(null);

  const handleOperationClick = async (operationId: string) => {
    setSelectedOperation(operationId);
    setIsLoading(true);
    
    // Simulation de chargement
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setIsLoading(false);
    onSelectOperation(operationId);
  };

  if (isLoading) {
    return (
      <div className="absolute inset-0 z-50">
        <LoadingScreen message="Chargement du service…" />
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh w-full flex-col px-6 py-12">
      {onBack && (
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-8 w-fit text-white hover:bg-white/10"
        >
          <ArrowLeft className="mr-2 size-5" />
          Retour
        </Button>
      )}

      <div className="mx-auto w-full max-w-6xl">
        <h2 className="mb-12 text-center text-4xl font-bold text-white md:text-5xl">
          Espace Opérations
        </h2>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-3">
          {operations.map((operation) => (
            <button
              key={operation.id}
              onClick={() => handleOperationClick(operation.id)}
              className="group flex flex-col items-center justify-center gap-4 rounded-xl bg-white/10 p-8 backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:scale-105 active:scale-95 border border-white/20"
            >
              <div className="text-white group-hover:scale-110 transition-transform duration-300">
                {operation.icon}
              </div>
              <p className="text-center text-lg font-semibold text-white">
                {operation.label}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

