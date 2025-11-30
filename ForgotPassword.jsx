import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleReset = async () => {
    if (!email) {
      alert("Por favor, preencha o e-mail.");
      return;
    }
    // 🔹 Simulação de envio (integrar futuramente com Firebase)
    setEnviado(true);
    setTimeout(() => {
      alert(`Um link de redefinição foi enviado para ${email} ✅`);
      setEnviado(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 dark:from-neutral-900 dark:to-neutral-950 transition-colors duration-300 px-4">
      <div className="w-full max-w-md bg-white dark:bg-neutral-800 rounded-2xl shadow-md p-8 border border-gray-100 dark:border-neutral-700">
        {/* 🔹 Cabeçalho */}
        <h1 className="text-3xl font-bold text-center text-rose-600 dark:text-rose-400 mb-2">
          🔒 Esqueci a Senha
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-6 text-sm leading-relaxed">
          Insira o e-mail cadastrado para receber um link de redefinição de senha.
        </p>

        {/* 🔹 Campo de e-mail */}
        <div className="space-y-3">
          <input
            type="email"
            placeholder="E-mail cadastrado"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 dark:border-neutral-600 rounded-md px-4 py-2 text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-neutral-700 focus:ring-2 focus:ring-rose-500 focus:outline-none transition"
          />
          <button
            onClick={handleReset}
            disabled={enviado}
            className={`w-full py-2 rounded-md font-medium text-white transition ${
              enviado
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-rose-600 hover:bg-rose-700"
            }`}
          >
            {enviado ? "Enviando..." : "Enviar link de redefinição"}
          </button>
        </div>

        {/* 🔹 Link de retorno */}
        <div className="text-center mt-6">
          <Link
            to="/login"
            className="text-sm text-gray-600 dark:text-gray-300 hover:underline"
          >
            Voltar ao login
          </Link>
        </div>
      </div>
    </div>
  );
}
