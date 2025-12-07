"use client";

import { Spinner } from "@/components/ui/spinner";

type LoadingScreenProps = {
  message?: string;
};

export default function LoadingScreen({ 
  message = "Veuillez patienter..." 
}: LoadingScreenProps) {
  return (
    <div className="flex min-h-dvh w-full flex-col items-center justify-center bg-white px-6">
      <div className="flex flex-col items-center gap-6">
        <Spinner className="size-12 text-[#16A34A]" />
        <div className="text-center">
          <p className="text-lg font-semibold text-gray-900">{message}</p>
        </div>
      </div>
    </div>
  );
}

