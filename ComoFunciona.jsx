import React from "react";
import { useNavigate } from "react-router-dom";
import { Recycle, ShoppingBag, HeartHandshake } from "lucide-react";

export default function ComoFunciona() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-100 transition-colors duration-300 py-12 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* 🔹 Cabeçalho */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-rose-600 dark:text-rose-400 mb-6">
          ♻️ Como Funciona o Reuse Brechó Digital
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
          O Reuse Brechó Digital é uma plataforma que conecta pessoas que desejam
          comprar e revender roupas de forma sustentável. Cada compra e revenda
          ajuda a reduzir o desperdício e apoia o consumo consciente 🌱.
        </p>

        {/* 🔹 Etapas */}
        <div className="grid gap-10 md:grid-cols-3 text-left">
          {/* Etapa 1 */}
          <div className="bg-white dark:bg-neutral-800 rounded-2xl p-8 shadow-md hover:shadow-lg transition-all border border-gray-100 dark:border-neutral-700">
            <div className="flex justify-center mb-4">
              <ShoppingBag className="w-12 h-12 text-rose-500" />
            </div>
            <h2 className="text-2xl font-bold text-center mb-3 text-gray-900 dark:text-gray-100">
              1. Escolha suas peças
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
              Explore nossa coleção exclusiva de produtos únicos e selecionados.
              Cada item conta uma história e está pronto para ganhar uma nova
              vida.
            </p>
          </div>

          {/* Etapa 2 */}
          <div className="bg-white dark:bg-neutral-800 rounded-2xl p-8 shadow-md hover:shadow-lg transition-all border border-gray-100 dark:border-neutral-700">
            <div className="flex justify-center mb-4">
              <Recycle className="w-12 h-12 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-center mb-3 text-gray-900 dark:text-gray-100">
              2. Reuse com propósito
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
              Comprar no Reuse é adotar um estilo de vida sustentável. Dê uma
              nova chance a roupas incríveis, reduzindo o impacto ambiental da
              moda.
            </p>
          </div>

          {/* Etapa 3 */}
          <div className="bg-white dark:bg-neutral-800 rounded-2xl p-8 shadow-md hover:shadow-lg transition-all border border-gray-100 dark:border-neutral-700">
            <div className="flex justify-center mb-4">
              <HeartHandshake className="w-12 h-12 text-rose-500" />
            </div>
            <h2 className="text-2xl font-bold text-center mb-3 text-gray-900 dark:text-gray-100">
              3. Faça parte da mudança
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
              Junte-se a uma comunidade que acredita na moda circular e no
              consumo consciente. Cada pequena ação faz a diferença 💖.
            </p>
          </div>
        </div>

        {/* 🔹 Botão voltar */}
        <div className="mt-16">
          <button
            onClick={() => navigate("/produtos")}
            className="px-6 py-3 bg-rose-600 text-white rounded-lg text-lg font-medium hover:bg-rose-700 transition-all shadow-md"
          >
            Voltar para a Loja
          </button>
        </div>
      </div>
    </div>
  );
}
