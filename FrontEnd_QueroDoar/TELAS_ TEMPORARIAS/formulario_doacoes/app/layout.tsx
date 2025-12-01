"use client";

import "@/stylesheets/globals.css";
import "@/stylesheets/fonts.css";
import Provider from "@/components/Provider";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const metadata = {
  title: "Quero Doar – Formulário",
  description: "Formulário de doação",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideSubtitle = pathname.startsWith("/thank-you");

  return (
    <html lang="pt-BR">
      {/* fundo do formulário */}
      <body className="w-full min-h-screen flex justify-center form-bg">
        
        {/* container central — totalmente transparente */}
        <div className="w-full max-w-[1100px] px-6 lg:px-12">

          {/* LOGO */}
          <header className="w-full flex flex-col items-center pt-12">
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/logo.png"
                width={110}
                height={110}
                alt="Logo"
                priority
              />
            </Link>

            {/* texto mostra em tudo exceto no thank-you */}
            {!hideSubtitle && (
              <p className="text-center text-[#363636] text-sm font-light tracking-wide mt-4">
                Preencha os dados abaixo para continuar
              </p>
            )}
          </header>

          {/* FORM (FormWrapper fica transparente agora) */}
          <main className="w-full flex justify-center mt-4 pb-12">
            <Provider>{children}</Provider>
          </main>

        </div>
      </body>
    </html>
  );
}
