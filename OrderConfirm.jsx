import React from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, Home, Receipt } from "lucide-react";

export default function OrderConfirm() {
  const navigate = useNavigate();

  const pedido = JSON.parse(localStorage.getItem("ultimoPedido")) || {
    numero: Math.floor(Math.random() * 900000) + 100000,
    total: 0,
    itens: [],
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 transition-colors duration-300 py-10 px-6">
      <div className="max-w-3xl mx-auto bg-white dark:bg-neutral-800 rounded-2xl shadow-md border border-gray-100 dark:border-neutral-700 p-8 md:p-10 text-center">
        {/* Ícone de sucesso */}
        <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />

        {/* Cabeçalho */}
        <h1 className="text-3xl font-bold text-rose-600 dark:text-rose-400 mb-2">
          Pedido Confirmado!
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Obrigado por comprar com a <strong>Reuse Brechó Digital</strong>.  
          Seu pedido foi recebido e está sendo processado.
        </p>

        {/* Informações do pedido */}
        <div className="bg-gray-50 dark:bg-neutral-700/50 border border-gray-200 dark:border-neutral-600 rounded-xl p-6 text-left mb-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Receipt className="w-5 h-5 text-rose-500" /> Detalhes do Pedido
          </h2>

          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            Número do Pedido:{" "}
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              #{pedido.numero}
            </span>
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Total:{" "}
            <span className="font-semibold text-rose-600 dark:text-rose-400">
              R$ {pedido.total.toFixed(2)}
            </span>
          </p>

          {pedido.itens.length > 0 && (
            <ul className="space-y-2">
              {pedido.itens.map((item) => (
                <li
                  key={item.id}
                  className="flex justify-between text-sm border-b border-gray-200 dark:border-neutral-600 pb-1"
                >
                  <span>
                    {item.quantidade || 1}x {item.nome}
                  </span>
                  <span>R$ {(item.preco * (item.quantidade || 1)).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Ações */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
          <button
            onClick={() => navigate("/home")}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition font-medium shadow-md"
          >
            <Home className="w-5 h-5" /> Voltar à Home
          </button>
          <button
            onClick={() => navigate("/produtos")}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-200 dark:bg-neutral-700 text-gray-800 dark:text-gray-100 rounded-lg hover:bg-gray-300 dark:hover:bg-neutral-600 transition font-medium"
          >
            Continuar Comprando
          </button>
        </div>
      </div>
    </div>
  );
}
