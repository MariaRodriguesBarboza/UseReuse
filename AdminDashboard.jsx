// src/pages/AdminDashboard.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate, Link } from "react-router-dom";
import {
  Package,
  ShoppingBag,
  Users,
  ArrowLeft,
  List,
  Calendar,
} from "lucide-react";
import { auth, db } from "../config/firebase";
import {
  collection,
  query,
  onSnapshot,
  orderBy,
} from "firebase/firestore";

export default function AdminDashboard() {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();

  const [role, setRole] = useState(null);
  const [pedidos, setPedidos] = useState([]);
  const [produtos, setProdutos] = useState([]);

  // Verifica se é admin
  useEffect(() => {
    const storedRole = localStorage.getItem("userRole");

    if (storedRole === "admin" || user?.email === "admin@reuse.com") {
      setRole("admin");
    } else if (user) {
      // logado mas não é admin
      setRole("user");
      navigate("/");
    }
  }, [user, navigate]);

  // Carrega pedidos e produtos do Firestore
  useEffect(() => {
    if (role !== "admin") return;

    // Pedidos
    const qPedidos = query(
      collection(db, "pedidos"),
      orderBy("data", "desc")
    );

    const unsubPedidos = onSnapshot(qPedidos, (snap) => {
      const lista = snap.docs.map((doc) => {
        const data = doc.data();

        // Converte Timestamp de "data" para string legível
        let dataFormatada = "";
        if (data.data && data.data.seconds != null) {
          dataFormatada = new Date(
            data.data.seconds * 1000
          ).toLocaleString("pt-BR");
        }

        return {
          id: doc.id,
          ...data,
          dataFormatada,
        };
      });

      setPedidos(lista);
    });

    // Produtos
    const qProdutos = query(
      collection(db, "produtos"),
      orderBy("criadoEm", "desc")
    );

    const unsubProdutos = onSnapshot(qProdutos, (snap) => {
      const lista = snap.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
        };
      });

      setProdutos(lista);
    });

    return () => {
      unsubPedidos();
      unsubProdutos();
    };
  }, [role]);

  // Quantidade de clientes distintos que fizeram pedidos
  const totalClientes = useMemo(() => {
    const ids = new Set(
      pedidos
        .map((p) => p.usuarioId || p.userId)
        .filter((id) => typeof id === "string" && id.length > 0)
    );
    return ids.size;
  }, [pedidos]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100">
        <p>Carregando...</p>
      </div>
    );
  }

  if (role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100">
        <p>Você não tem permissão para acessar este painel.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 transition-colors duration-300 py-10 px-6">
      <div className="max-w-6xl mx-auto bg-white dark:bg-neutral-800 rounded-2xl shadow-md border border-gray-100 dark:border-neutral-700 p-8 md:p-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </button>

          <div className="text-center flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-rose-600 dark:text-rose-400">
              Painel administrativo
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">
              Visão geral de pedidos, produtos e clientes.
            </p>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/admin/produtos"
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-600 text-sm hover:bg-gray-100 dark:hover:bg-neutral-700 transition"
            >
              <List className="w-4 h-4" /> Gerenciar produtos
            </Link>
            <Link
              to="/admin/produtos/novo"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-600 text-white text-sm hover:bg-rose-700 transition"
            >
              <Package className="w-4 h-4" /> Novo produto
            </Link>
          </div>
        </div>

        {/* Cards principais */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <div className="bg-gray-50 dark:bg-neutral-700 rounded-xl p-6 text-center border border-gray-200 dark:border-neutral-600">
            <ShoppingBag className="w-8 h-8 text-rose-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
              Pedidos
            </h3>
            <p className="text-2xl font-bold text-rose-600 dark:text-rose-400">
              {pedidos.length}
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-neutral-700 rounded-xl p-6 text-center border border-gray-200 dark:border-neutral-600">
            <Package className="w-8 h-8 text-emerald-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
              Produtos
            </h3>
            <p className="text-2xl font-bold text-emerald-600">
              {produtos.length}
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-neutral-700 rounded-xl p-6 text-center border border-gray-200 dark:border-neutral-600">
            <Users className="w-8 h-8 text-indigo-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
              Clientes
            </h3>
            <p className="text-2xl font-bold text-indigo-600">
              {totalClientes}
            </p>
          </div>
        </div>

        {/* Seção de resumos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Últimos pedidos */}
          <div>
            <h2 className="text-lg font-semibold mb-4 text-rose-600 dark:text-rose-400">
              Últimos pedidos
            </h2>
            <div className="bg-gray-50 dark:bg-neutral-700 rounded-xl p-4 border border-gray-200 dark:border-neutral-600 max-h-80 overflow-y-auto">
              {pedidos.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-300 text-center">
                  Nenhum pedido registrado ainda.
                </p>
              ) : (
                <ul className="space-y-3">
                  {pedidos.slice(0, 5).map((pedido) => (
                    <li
                      key={pedido.id}
                      className="flex justify-between items-start border-b border-gray-200 dark:border-neutral-600 pb-2 text-sm"
                    >
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-100">
                          #{pedido.numero || pedido.id?.slice(-6)}
                        </p>
                        {pedido.dataFormatada && (
                          <p className="text-xs text-gray-500 dark:text-gray-300 flex items-center gap-1 mt-0.5">
                            <Calendar className="w-3 h-3" />
                            {pedido.dataFormatada}
                          </p>
                        )}
                      </div>
                      <p className="text-rose-500 font-semibold">
                        R$ {Number(pedido.total || 0).toFixed(2)}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Produtos recentes */}
          <div>
            <h2 className="text-lg font-semibold mb-4 text-emerald-600">
              Produtos recentes
            </h2>
            <div className="bg-gray-50 dark:bg-neutral-700 rounded-xl p-4 border border-gray-200 dark:border-neutral-600 max-h-80 overflow-y-auto">
              {produtos.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-300 text-center">
                  Nenhum produto cadastrado ainda.
                </p>
              ) : (
                <ul className="space-y-3">
                  {produtos.slice(0, 5).map((produto) => (
                    <li
                      key={produto.id}
                      className="flex justify-between items-center border-b border-gray-200 dark:border-neutral-600 pb-2 text-sm"
                    >
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {produto.nome}
                      </span>
                      <span className="text-gray-600 dark:text-gray-300">
                        R$ {Number(produto.preco || 0).toFixed(2)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
