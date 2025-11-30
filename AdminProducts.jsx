import React, { useEffect, useState, useMemo } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Plus, Edit2, Trash2, ArrowLeft } from "lucide-react";
import ConfirmModal from "../components/ConfirmModal";
import { collection, onSnapshot, query, orderBy, doc, deleteDoc } from "firebase/firestore";
import { db } from "../config/firebase";

export default function AdminProducts() {
  const [produtos, setProdutos] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [categoriaFilter, setCategoriaFilter] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [targetToDelete, setTargetToDelete] = useState(null);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const q = query(collection(db, "produtos"), orderBy("criadoEm", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      const lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setProdutos(lista);
    });
    return () => unsub();
  }, []);

  const categorias = useMemo(() => {
    const s = new Set(produtos.map((p) => p.categoria || "Sem categoria"));
    return ["", ...Array.from(s)];
  }, [produtos]);

  useEffect(() => {
    const q = search.trim().toLowerCase();
    const result = produtos.filter((p) => {
      const matchesSearch =
        !q ||
        p.nome.toLowerCase().includes(q) ||
        (p.descricao || "").toLowerCase().includes(q);
      const matchesCategoria = !categoriaFilter || (p.categoria || "") === categoriaFilter;
      return matchesSearch && matchesCategoria;
    });
    setFiltered(result);
  }, [produtos, search, categoriaFilter]);

  const askRemove = (p) => {
    setTargetToDelete(p);
    setModalOpen(true);
  };

  const remover = async () => {
    if (!targetToDelete) return;
    try {
      setLoadingDelete(true);
      await deleteDoc(doc(db, "produtos", targetToDelete.id));
      setModalOpen(false);
      setTargetToDelete(null);
    } catch (err) {
      console.error("Erro ao excluir produto:", err);
      alert("Erro ao excluir produto.");
    } finally {
      setLoadingDelete(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 py-10 px-6">
      <ConfirmModal
        open={modalOpen}
        title="Excluir produto"
        message={
          targetToDelete
            ? `Deseja realmente excluir "${targetToDelete.nome}"? Esta ação não pode ser desfeita.`
            : ""
        }
        onConfirm={remover}
        onCancel={() => {
          setModalOpen(false);
          setTargetToDelete(null);
        }}
        loading={loadingDelete}
      />

      <div className="max-w-6xl mx-auto bg-white dark:bg-neutral-800 rounded-2xl shadow-md border border-gray-100 dark:border-neutral-700 p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/admin")}
              className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-rose-600 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </button>
            <h1 className="text-2xl font-bold text-rose-600 dark:text-rose-400">
              Gerenciar produtos
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/admin/produtos/novo"
              className="flex items-center gap-2 px-4 py-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition"
            >
              <Plus className="w-4 h-4" />
              Novo produto
            </Link>
          </div>
        </div>

        <div className="mb-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nome ou descrição"
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
          <select
            value={categoriaFilter}
            onChange={(e) => setCategoriaFilter(e.target.value)}
            className="w-56 px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-700 text-gray-900 dark:text-gray-100"
          >
            <option value="">Todas as categorias</option>
            {categorias.map((c) =>
              c ? (
                <option key={c} value={c}>
                  {c}
                </option>
              ) : null
            )}
          </select>
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-gray-600 dark:text-gray-300">
            Nenhum produto encontrado.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <div
                key={p.id}
                className="bg-gray-50 dark:bg-neutral-700 rounded-xl border border-gray-200 dark:border-neutral-600 p-4 flex flex-col"
              >
                {p.imagem && (
                  <img
                    src={p.imagem}
                    alt={p.nome}
                    className="w-full h-40 object-cover rounded-lg mb-3 border border-gray-200 dark:border-neutral-600"
                  />
                )}
                <h2 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                  {p.nome}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-300 line-clamp-2 mb-2">
                  {p.descricao}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-300 mb-1">
                  Categoria:{" "}
                  <span className="font-medium">
                    {p.categoria || "Sem categoria"}
                  </span>
                </p>
                <p className="text-lg font-bold text-rose-600 dark:text-rose-400 mb-3">
                  R$ {Number(p.preco || 0).toFixed(2)}
                </p>

                <div className="mt-auto flex items-center justify-between gap-2">
                  <button
                    onClick={() => navigate(`/admin/produtos/${p.id}/editar`)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-500 text-sm hover:bg-gray-100 dark:hover:bg-neutral-600 transition"
                  >
                    <Edit2 className="w-4 h-4" />
                    Editar
                  </button>
                  <button
                    onClick={() => askRemove(p)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-red-500 text-white text-sm hover:bg-red-600 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                    Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
