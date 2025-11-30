import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Loader2 } from "lucide-react";
import { db, storage } from "../config/firebase";
import {
  collection,
  addDoc,
  doc,
  getDoc,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

export default function ProductForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [imagem, setImagem] = useState("");
  const [categoria, setCategoria] = useState("");
  const [condicao, setCondicao] = useState("");
  const [estoque, setEstoque] = useState(1);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(null);
  const [localPreview, setLocalPreview] = useState("");

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      try {
        const docRef = doc(db, "produtos", id);
        const snap = await getDoc(docRef);
        if (!snap.exists()) return navigate("/admin/produtos");
        const data = snap.data();
        setNome(data.nome || "");
        setDescricao(data.descricao || "");
        setPreco(String(data.preco || ""));
        setImagem(data.imagem || "");
        setCategoria(data.categoria || "");
        setCondicao(data.condicao || "");
        setEstoque(data.estoque || 1);
        setLocalPreview(data.imagem || "");
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, [id, navigate]);

  const validar = () => {
    if (!nome.trim()) return "Nome é obrigatório.";
    if (!preco || Number(preco) <= 0) return "Preço deve ser maior que 0.";
    if (!imagem.trim()) return "Informe a URL da imagem ou faça upload.";
    return null;
  };

  const handleFile = (file) => {
    if (!file) return;
    const filename = `produtos/${Date.now()}-${file.name}`;
    const storageRef = ref(storage, filename);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const percent = Math.round(
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100
        );
        setUploadProgress(percent);
      },
      (error) => {
        console.error("Erro upload:", error);
        alert("Erro ao enviar imagem.");
        setUploadProgress(null);
      },
      async () => {
        const url = await getDownloadURL(uploadTask.snapshot.ref);
        setImagem(url);
        setLocalPreview(url);
        setUploadProgress(null);
      }
    );
  };

  const salvar = async (e) => {
    e.preventDefault();
    const err = validar();
    if (err) {
      alert(err);
      return;
    }
    setLoading(true);
    try {
      if (id) {
        const docRef = doc(db, "produtos", id);
        await updateDoc(docRef, {
          nome: nome.trim(),
          descricao: descricao.trim(),
          preco: Number(preco),
          imagem: imagem.trim(),
          categoria: categoria.trim(),
          condicao: condicao.trim(),
          estoque: Number(estoque),
          atualizadoEm: serverTimestamp(),
        });
      } else {
        await addDoc(collection(db, "produtos"), {
          nome: nome.trim(),
          descricao: descricao.trim(),
          preco: Number(preco),
          imagem: imagem.trim(),
          categoria: categoria.trim(),
          condicao: condicao.trim(),
          estoque: Number(estoque),
          criadoEm: serverTimestamp(),
        });
      }

      setLoading(false);
      navigate("/admin/produtos");
    } catch (err) {
      console.error("Erro salvar produto:", err);
      alert("Erro ao salvar produto.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 py-10 px-6">
      <div className="max-w-2xl mx-auto bg-white dark:bg-neutral-800 rounded-2xl shadow-md border border-gray-100 dark:border-neutral-700 p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate("/admin/produtos")}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </button>
          <h1 className="text-2xl font-bold text-rose-600 dark:text-rose-400">
            {id ? "Editar produto" : "Novo produto"}
          </h1>
        </div>

        <form onSubmit={salvar} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Nome</label>
            <input
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Descrição</label>
            <textarea
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Preço</label>
              <input
                type="number"
                step="0.01"
                value={preco}
                onChange={(e) => setPreco(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Estoque</label>
              <input
                type="number"
                min={1}
                value={estoque}
                onChange={(e) => setEstoque(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1">Categoria</label>
            <input
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Condição</label>
            <input
              value={condicao}
              onChange={(e) => setCondicao(e.target.value)}
              placeholder="Novo, seminovo, usado etc."
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm mb-1">Imagem</label>
            <input
              value={imagem}
              onChange={(e) => setImagem(e.target.value)}
              placeholder="URL da imagem (opcional se fizer upload)"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleFile(e.target.files?.[0])}
              className="block w-full text-sm text-gray-600 dark:text-gray-300"
            />
            {uploadProgress !== null && (
              <p className="text-xs text-gray-500">Upload: {uploadProgress}%</p>
            )}
            {localPreview && (
              <img
                src={localPreview}
                alt="Pré-visualização"
                className="mt-2 w-40 h-40 object-cover rounded-lg border border-gray-200 dark:border-neutral-700"
              />
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-rose-600 text-white font-medium hover:bg-rose-700 transition disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Salvar"}
          </button>
        </form>
      </div>
    </div>
  );
}
