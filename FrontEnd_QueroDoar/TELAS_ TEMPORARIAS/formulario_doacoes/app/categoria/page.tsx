'use client';

import clsx from "clsx";
import useAppFormContext from "@/lib/hooks/useAppFormContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import roupasIcon from "@/images/roupas.png";
import calcadosIcon from "@/images/sapatos.png";
import brinquedosIcon from "@/images/brinquedo.png";

import FormWrapper from "@/components/FormWrapper";
import FormActions from "@/components/FormActions";

export default function PlanPage() {
  const router = useRouter();
  const { register, trigger, formState, watch } = useAppFormContext();
  const { errors } = formState;

  const selectedCategory = watch("category");

  const validateStep = async () => {
    const ok = await trigger();
    if (ok) router.push("/addons");
  };

  const categories = [
    { id: "roupas", label: "Roupas", icon: roupasIcon },
    { id: "calcados", label: "Calçados", icon: calcadosIcon },
    { id: "brinquedos", label: "Brinquedos", icon: brinquedosIcon },
  ];

  return (
    <FormWrapper heading="Qual tipo de doação?">
      <p className="text-center text-[#2f2f2f] text-sm mb-8">
        Escolha uma categoria para continuar
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {categories.map((c) => (
          <label
            key={c.id}
            className={clsx(
              "cursor-pointer select-none flex flex-col items-center justify-center",
              "rounded-xl border bg-white",
              "py-10 px-6",
              "transition-all duration-300",
              "shadow-[0_2px_6px_rgba(0,0,0,0.10)]",

              selectedCategory === c.id
                ? "border-[#016ad1] scale-[1.08] bg-[#ffffff]"
                : "border-[#d1d1d1] hover:border-[#016ad1] hover:scale-[1.02]"
            )}
          >
            <div className="flex items-center justify-center mb-4">
              <Image
                src={c.icon}
                alt={c.label}
                width={48}
                height={48}
                className="opacity-100"
                style={{
                  filter:
                    "brightness(0) saturate(100%) invert(38%) sepia(92%) saturate(2669%) hue-rotate(339deg) brightness(97%) contrast(102%)",
                }}
              />
            </div>

            <span className="text-[#2f2f2f] text-[15px] font-normal">
              {c.label}
            </span>

            <input
              {...register("category", {
                required: "Selecione uma categoria",
              })}
              type="radio"
              value={c.id}
              className="hidden"
            />
          </label>
        ))}
      </div>

      {errors.category && (
        <p className="text-center text-[#ff3b30] text-sm mb-4 animate-shake">
          {errors.category.message}
        </p>
      )}

      <FormActions>
        <Link
          href="/info"
          className="text-[#2f2f2f] opacity-70 hover:opacity-100 transition text-sm"
        >
          Voltar
        </Link>

        <button
          type="button"
          onClick={validateStep}
          className="bg-[#fa525b] text-white py-3 px-10 rounded-md font-medium hover:opacity-90 transition"
        >
          Próximo
        </button>
      </FormActions>
    </FormWrapper>
  );
}
