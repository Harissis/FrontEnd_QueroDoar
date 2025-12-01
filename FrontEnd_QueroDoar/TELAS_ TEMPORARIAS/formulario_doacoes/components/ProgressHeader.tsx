"use client";

import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function ProgressHeader() {
  const pathname = usePathname();

  const steps = [
    { id: 1, path: "/info" },
    { id: 2, path: "/plan" },
    { id: 3, path: "/addons" },
    { id: 4, path: "/summary" },
  ];

  const activeStep =
    steps.find((s) => pathname.startsWith(s.path))?.id ?? 1;

  return (
    <div className="w-full flex justify-center">
      <div className="flex items-center gap-4">
        {steps.map((step, index) => {
          const isActive = step.id === activeStep;
          const isCompleted = step.id < activeStep;

          return (
            <div key={step.id} className="flex items-center gap-4">
              {/* bolinha */}
              <div
                className={clsx(
                  "w-11 h-11 rounded-full flex items-center justify-center",
                  "text-[16px] font-semibold select-none",
                  "border-[4px] transition-all duration-300 animate-fade-scale",
                  isActive
                    ? "border-[#fa525b] text-black bg-white scale-110"
                    : isCompleted
                    ? "bg-[#8a8a8a] border-[#8a8a8a] text-white"
                    : "bg-white border-[#8a8a8a] text-black"
                )}
              >
                {step.id}
              </div>

              {/* linha */}
              {index < steps.length - 1 && (
                <div
                  className={clsx(
                    "h-[3px] w-16 rounded-full transition-all duration-300",
                    isCompleted ? "bg-[#8a8a8a]" : "bg-[#8a8a8a]/70"
                  )}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
