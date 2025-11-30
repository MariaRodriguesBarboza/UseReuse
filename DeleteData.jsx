import React from "react";
import { useNavigate } from "react-router-dom";
import { ShieldAlert } from "lucide-react";

export default function DeleteData() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 transition-colors duration-300 py-12 px-6">
      <div className="max-w-3xl mx-auto bg-white dark:bg-neutral-800 shadow-md rounded-2xl p-8 md:p-10 border border-gray-100 dark:border-neutral-700 transition-all">
        {/* 🔹 Cabeçalho */}
        <div className="flex flex-col items-center text-center mb-8">
          <ShieldAlert className="w-16 h-16 text-rose-500 mb-4" />
          <h1 className="text-3xl font-bold text-rose-600 dark:text-rose-400 mb-2">
            Exclusão de Dados
          </h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-xl leading-relaxed">
            Caso deseje <strong>excluir permanentemente</strong> seus dados pessoais do
            <strong> Reuse Brechó Digital</strong>, siga as instruções abaixo. Essa ação é
            irreversível e será processada de acordo com a{" "}
            <span className="font-semibold text-rose-600 dark:text-rose-400">
              Lei Geral de Proteção de Dados (LGPD)
            </span>.
          </p>
        </div>

        {/* 🔹 Conteúdo principal */}
        <div className="bg-gray-50 dark:bg-neutral-700/50 rounded-xl p-6 border border-gray-200 dark:border-neutral-600 mb-8">
          <p className="text-gray-700 dark:text-gray-200 mb-4">
            Para solicitar a exclusão, envie um e-mail para nossa equipe de suporte:
          </p>
          <div className="text-center">
            <a
              href="mailto:suporte@reusebrecho.com"
              className="inline-block text-rose-600 dark:text-rose-400 font-semibold underline hover:text-rose-700 dark:hover:text-rose-300 transition"
            >
              suporte@reusebrecho.com
            </a>
          </div>
          <p className="text-gray-700 dark:text-gray-300 mt-4 leading-relaxed">
            Após o recebimento da solicitação, seus dados serão analisados e removidos de
            forma <strong>segura e definitiva</strong> dentro de até{" "}
            <strong>5 dias úteis</strong>.
          </p>
        </div>

        {/* 🔹 Aviso final */}
        <div className="text-sm text-gray-500 dark:text-gray-400 mb-10 text-center">
          💡 Recomendamos realizar o download de quaisquer informações ou comprovantes
          antes de solicitar a exclusão da conta.
        </div>

        {/* 🔹 Botão de retorno */}
        <div className="flex justify-center">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-all font-medium shadow-md"
          >
            Voltar
          </button>
        </div>
      </div>
    </div>
  );
}
