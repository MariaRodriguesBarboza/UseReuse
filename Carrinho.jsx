import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

export default function Carrinho() {
  const [itens, setItens] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const carrinho = JSON.parse(localStorage.getItem("carrinho") || "[]");
      setItens(Array.isArray(carrinho) ? carrinho : []);
    } catch {
      setItens([]);
    }
  }, []);

  const atualizarStorage = (lista) => {
    localStorage.setItem("carrinho", JSON.stringify(lista));
    window.dispatchEvent(new Event("carrinhoAtualizado"));
  };

  const removerItem = (id) => {
    const atualizado = itens.filter((item) => item.id !== id);
    setItens(atualizado);
    atualizarStorage(atualizado);
    toast.success("Item removido do carrinho.");
  };

  const total = itens.reduce(
    (acc, item) => acc + item.preco * (item.quantidade || 1),
    0
  );

  const irParaCheckout = () => {
    if (!itens.length) {
      toast.error("Seu carrinho está vazio.");
      return;
    }
    navigate("/checkout");
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 transition-colors duration-300 py-10 px-6">
      <div className="max-w-5xl mx-auto bg-white dark:bg-neutral-800 rounded-2xl shadow-md border border-gray-100 dark:border-neutral-700 p-8 md:p-10">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </button>
          <h1 className="text-2xl font-bold text-rose-600 dark:text-rose-400">
            🛍️ Meu Carrinho
          </h1>
        </div>

        {/* Lista de itens */}
        {itens.length === 0 ? (
          <p className="text-center text-gray-600 dark:text-gray-300">
            Seu carrinho está vazio 😢
          </p>
        ) : (
          <div className="space-y-6">
            {itens.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center sm:items-center justify-between gap-4 bg-neutral-50 dark:bg-neutral-900 p-4 rounded-xl border border-gray-200 dark:border-neutral-600"
              >
                <div className="flex items-center gap-4 w-full">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-neutral-200 dark:bg-neutral-700 flex-shrink-0">
                    {item.imagem && (
                      <img
                        src={item.imagem}
                        alt={item.nome}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900 dark:text-neutral-100">
                      {item.nome}
                    </p>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                      Quantidade: {item.quantidade || 1}
                    </p>
                    <p className="text-rose-600 dark:text-rose-400 font-semibold">
                      R$ {(item.preco * (item.quantidade || 1)).toFixed(2)}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => removerItem(item.id)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-600 text-white text-sm hover:bg-rose-700 transition"
                >
                  <Trash2 className="w-4 h-4" />
                  Remover
                </button>
              </div>
            ))}

            <div className="flex items-center justify-between mt-4">
              <p className="text-lg font-semibold">
                Total:{" "}
                <span className="text-rose-600 dark:text-rose-400">
                  R$ {total.toFixed(2)}
                </span>
              </p>
              <button
                onClick={irParaCheckout}
                className="px-6 py-3 bg-rose-600 text-white rounded-lg font-semibold hover:bg-rose-700 transition shadow-md"
              >
                Finalizar compra
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
