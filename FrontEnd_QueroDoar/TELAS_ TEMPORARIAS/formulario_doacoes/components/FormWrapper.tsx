import clsx from "clsx";
import ProgressHeader from "./ProgressHeader";

export default function FormWrapper({
  children,
  heading,
  description,
  topRight,
}: FormWrapperProps) {
  return (
    <section className="w-full flex justify-center">
      <div
        className={clsx(
          "w-full max-w-[600px]",
          // 100% TRANSPARENTE — sem blur, sem opacidade
          "bg-transparent backdrop-blur-none",
          "rounded-none",
          "shadow-[0_2px_10px_rgba(0,0,0,0.20)]",
          "px-10 py-14 flex flex-col relative"
        )}
      >
        {topRight && (
          <div
            className="absolute z-20"
            style={{ right: 48, top: 117 }}
          >
            {topRight}
          </div>
        )}

        <div className="mb-6 relative flex justify-center">
          <ProgressHeader />
        </div>

        <h1 className="text-[18px] font-medium text-gray-900 text-center mb-2">
          {heading}
        </h1>

        <div className="w-full">{children}</div>
      </div>
    </section>
  );
}

interface FormWrapperProps {
  children: React.ReactNode;
  topRight?: React.ReactNode;
  heading: string;
  description?: string;
}
