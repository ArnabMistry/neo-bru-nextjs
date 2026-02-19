"use client";

import { useEffect, useState } from "react";

export default function Loader({ onFinish }: { onFinish: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const sequence = [
      () => setStep(1),
      () => setStep(2),
      () => setStep(3),
      () => {
        setTimeout(onFinish, 800);
      },
    ];

    sequence.forEach((fn, i) =>
      setTimeout(fn, i * 800)
    );
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-9999 bg-white flex items-center justify-center overflow-hidden dark:bg-black">
      
      {/* Words positioned EXACTLY like hero */}
      <div className="absolute bottom-10 left-20 text-9xl font-black uppercase">
        <span className={`transition-opacity duration-700 ${step >= 1 ? "opacity-100 text-black dark:text-white" : "opacity-0"}`}>
          BUILD
        </span>
      </div>

      <div className="absolute bottom-10 left-[40%] text-9xl font-black uppercase">
        <span className={`transition-opacity duration-700 ${step >= 2 ? "opacity-100 text-black dark:text-white" : "opacity-0"}`}>
          SHIP
        </span>
      </div>

      <div className="absolute bottom-10 right-20 text-9xl font-black uppercase">
        <span className={`transition-opacity duration-700 ${step >= 3 ? "opacity-100 text-black dark:text-white" : "opacity-0"}`}>
          SCALE
        </span>
      </div>
    </div>
  );
}
