"use client";

import { useState } from "react";

export default function SigninForm() {
  const [remember, setRemember] = useState(false);

  const handleCpfChange = (e: any) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 11) value = value.slice(0, 11);
    if (value.length > 3) value = value.replace(/(\d{3})(\d)/, "$1.$2");
    if (value.length > 6) value = value.replace(/(\d{3})(\d{3})(\d)/, "$1.$2.$3");
    if (value.length > 9)
      value = value.replace(/(\d{3})(\d{3})(\d{3})(\d)/, "$1.$2.$3-$4");
    e.target.value = value;
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const cpfCnpj = e.target.cpf.value.replace(/\D/g, "");
    const senha = e.target.senha.value;

    try {
      const response = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ cpfCnpj, senha }),
      });

      if (!response.ok) {
        alert("CPF ou senha incorretos.");
        return;
      }

      const data = await response.json();
      console.log("Token recebido:", data.token);

      // Salva o token localmente
      localStorage.setItem("token", data.token);

      // Redireciona o usuário após login
      window.location.href = "/http://localhost:3000/";
    } catch (error) {
      console.error("Erro ao fazer login:", error);
      alert("Erro ao tentar fazer login.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* CPF */}
      <div className="mb-8">
        <label className="text-dark mb-3 block text-sm dark:text-white">
          Seu CPF
        </label>
        <input
          type="text"
          name="cpf"
          placeholder="Seu CPF"
          maxLength={14}
          onChange={handleCpfChange}
          className="border-stroke dark:text-body-color-dark dark:shadow-two text-body-color focus:border-[#fa525b] dark:focus:border-[#fa525b] w-full rounded-xs border bg-[#f8f8f8] px-6 py-3 text-base transition-all duration-300 dark:border-transparent dark:bg-[#2C303B] dark:focus:shadow-none"
        />
      </div>

      {/* SENHA */}
      <div className="mb-8">
        <label className="text-dark mb-3 block text-sm dark:text-white">
          Sua senha
        </label>
        <input
          type="password"
          name="senha"
          placeholder="Digite sua senha"
          className="border-stroke dark:text-body-color-dark dark:shadow-two text-body-color focus:border-[#fa525b] dark:focus:border-[#fa525b] w-full rounded-xs border bg-[#f8f8f8] px-6 py-3 text-base transition-all duration-300 dark:border-transparent dark:bg-[#2C303B] dark:focus:shadow-none"
        />
      </div>

      {/* CHECKBOX */}
      <div className="mb-8 flex flex-col justify-between sm:flex-row sm:items-center">
        <label
          className="text-body-color flex cursor-pointer items-center text-sm font-medium select-none"
          onClick={() => setRemember(!remember)}
        >
          <div className="mr-4 flex h-5 w-5 items-center justify-center rounded-sm border border-body-color/20 dark:border-white/10 bg-[#262626]">
            {remember && (
              <svg
                width="14"
                height="11"
                viewBox="0 0 14 11"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1 5L5 9L13 1"
                  stroke="#3056D3"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
          Lembrar meus dados
        </label>

        <a
          href="#0"
          className="text-[#0066cb] text-sm font-medium hover:underline"
        >
          Esqueceu a senha ?
        </a>
      </div>

      {/* BOTÃO */}
      <div className="mb-6">
        <button className="shadow-submit dark:shadow-submit-dark bg-[#fa525b] hover:bg-[#fa525b]/90 flex w-full items-center justify-center rounded-xs px-9 py-4 text-base font-medium text-white transition">
          Entrar
        </button>
      </div>
    </form>
  );
}
