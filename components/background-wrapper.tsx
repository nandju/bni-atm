"use client";

import FloatingLines from "@/components/floating-lines";

type BackgroundWrapperProps = {
  children: React.ReactNode;
  showBackground?: boolean;
};

export default function BackgroundWrapper({ 
  children, 
  showBackground = true 
}: BackgroundWrapperProps) {
  // Couleurs BNI : vert (prédominant), blanc, orange
  // Utilisation de nuances de vert pour le gradient
  const bniColors = [
    "#22C55E", // vert clair
    "#16A34A", // vert moyen
    "#15803D", // vert foncé
    "#F97316", // orange accent
  ];

  return (
    <div className="relative min-h-dvh w-full bg-background">
      {showBackground && (
        <div className="absolute inset-0 z-0">
          <FloatingLines
            linesGradient={bniColors}
            enabledWaves={["bottom", "middle", "top"]}
            lineCount={[4, 6, 3]}
            lineDistance={[8, 5, 10]}
            animationSpeed={0.6}
            interactive={false}
            bendRadius={5.0}
            bendStrength={-0.3}
            mouseDamping={0.05}
            parallax={false}
            parallaxStrength={0.1}
            mixBlendMode="screen"
          />
        </div>
      )}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

