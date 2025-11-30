import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const ProdutoDetalhe = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const fetchProduto = async () => {
      try {
        const resposta = await fetch(`http://localhost:5000/api/products/${id}`);
        if (!resposta.ok) throw new Error("Produto não encontrado");
        const data = await resposta.json();
        setProduto(data);
      } catch (err) {
        console.error("❌ Erro ao buscar produto:", err);
        setErro("Não foi possível carregar os detalhes do produto.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduto();
  }, [id]);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-neutral-50 dark:bg-neutral-900">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-600 dark:text-gray-300 mt-3">
            Carregando produto...
          </p>
        </div>
      </div>
    );

  if (erro)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-neutral-50 dark:bg-neutral-900 text-center">
        <p className="text-rose-500 text-lg font-medium">{erro}</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-4 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition"
        >
          Voltar
        </button>
      </div>
    );

  if (!produto) return null;

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 py-10 px-6">
      <div className="max-w-4xl mx-auto bg-white dark:bg-neutral-800 rounded-2xl shadow-soft p-6 md:p-10 transition">
        <button
          onClick={() => navigate(-1)}
          className="text-rose-500 hover:text-rose-600 mb-6 flex items-center gap-2 transition"
        >
          <span className="text-2xl">←</span> Voltar
        </button>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/2">
            <img
              src={produto.imagem}
              alt={produto.nome}
              className="w-full h-80 object-cover rounded-xl shadow-md"
            />
          </div>

          <div className="md:w-1/2 flex flex-col justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                {produto.nome}
              </h1>
              <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                {produto.descricao}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                Categoria:{" "}
                <span className="font-medium text-rose-600 dark:text-rose-400">
                  {produto.categoria}
                </span>
              </p>
              <p className="text-2xl font-bold text-rose-600 dark:text-rose-400 mt-4">
                R$ {produto.preco.toFixed(2)}
              </p>
            </div>

            <div className="mt-8 flex gap-3">
              <button className="flex-1 py-3 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition font-medium shadow-md">
                Adicionar ao carrinho 🛒
              </button>
              <button className="flex-1 py-3 border border-rose-400 text-rose-500 rounded-lg hover:bg-rose-50 dark:hover:bg-neutral-700 transition font-medium">
                Favoritar ❤️
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProdutoDetalhe;
