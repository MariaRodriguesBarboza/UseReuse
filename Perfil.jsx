import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { auth, db, storage } from "../config/firebase";
import { useNavigate } from "react-router-dom";
import { LogOut, ShoppingBag, Settings, Loader2 } from "lucide-react";
import { updateProfile } from "firebase/auth";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, updateDoc, setDoc, getDoc } from "firebase/firestore";
import toast from "react-hot-toast";

export default function Perfil() {
  const { user, userData, logout } = useAuth();
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [fotoURL, setFotoURL] = useState("");
  const [novoArquivo, setNovoArquivo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    const baseNome =
      user?.displayName ||
      userData?.displayName ||
      (userData?.role === "admin" ? "Administrador" : "") ||
      "";

    const baseFoto = user?.photoURL || userData?.fotoURL || "";

    setNome(baseNome);
    setFotoURL(baseFoto);
  }, [user, userData]);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const handleImagemChange = e => {
    if (e.target.files[0]) {
      setNovoArquivo(e.target.files[0]);
      setFotoURL(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSalvar = async () => {
    setErro("");
    setLoading(true);

    try {
      const uid = user ? user.uid : userData?.role === "admin" ? "admin" : null;
      if (!uid) throw new Error("Usuário não encontrado");

      let urlAtualizada = fotoURL;

      if (novoArquivo) {
        const storageRef = ref(storage, `usuarios/${uid}/${novoArquivo.name}`);
        await uploadBytes(storageRef, novoArquivo);
        urlAtualizada = await getDownloadURL(storageRef);
        setFotoURL(urlAtualizada);
      }

      if (user) {
        await updateProfile(auth.currentUser, {
          displayName: nome,
          photoURL: urlAtualizada || null,
        });
      }

      const userDocRef = doc(db, "usuarios", uid);
      const snap = await getDoc(userDocRef);

      if (snap.exists()) {
        await updateDoc(userDocRef, {
          nome,
          displayName: nome,
          fotoURL: urlAtualizada || "",
        });
      } else {
        await setDoc(userDocRef, {
          uid,
          nome,
          displayName: nome,
          fotoURL: urlAtualizada || "",
          role: userData?.role || "user",
          createdAt: new Date(),
        });
      }

      setNovoArquivo(null);
      setLoading(false);
      toast.success("Perfil atualizado com sucesso!");
    } catch (err) {
      console.error(err);
      setErro("Não foi possível atualizar o perfil.");
      setLoading(false);
      toast.error("Erro ao atualizar o perfil. Tente novamente.");
    }
  };

  const avatarInitial =
    (nome || user?.email || "").trim().charAt(0).toUpperCase() || "U";

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 transition-colors duration-300 py-10 px-6">
      <div className="max-w-3xl mx-auto bg-white dark:bg-neutral-800 rounded-2xl shadow-md border border-gray-100 dark:border-neutral-700 p-8 md:p-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-rose-600 dark:text-rose-400">
              Meu Perfil
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Gerencie suas informações e sua conta.
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 transition"
          >
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
          <div className="flex flex-col items-center gap-3">
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-rose-500/60 shadow-md bg-gray-100 dark:bg-neutral-700 flex items-center justify-center">
              {fotoURL ? (
                <img
                  src={fotoURL}
                  alt="Foto de perfil"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-3xl font-semibold text-rose-500 dark:text-rose-300">
                  {avatarInitial}
                </span>
              )}
            </div>
            <label className="cursor-pointer text-sm text-rose-600 dark:text-rose-400 hover:underline">
              Alterar foto
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImagemChange}
              />
            </label>
          </div>

          <div className="flex-1 w-full space-y-5">
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-300 mb-1">
                Nome
              </label>
              <input
                type="text"
                value={nome}
                onChange={e => setNome(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-600 bg-gray-50 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>

            {user && (
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-300 mb-1">
                  E-mail
                </label>
                <input
                  type="email"
                  value={user.email}
                  disabled
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-600 bg-gray-100 dark:bg-neutral-900 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                />
              </div>
            )}

            {erro && <p className="text-sm text-red-500">{erro}</p>}

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleSalvar}
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-rose-600 text-white font-medium hover:bg-rose-700 transition disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Settings className="w-4 h-4" />
                )}
                Salvar alterações
              </button>

              <button
                onClick={() => navigate("/pedidos")}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-600 text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-neutral-800 transition"
              >
                <ShoppingBag className="w-4 h-4" />
                Ver pedidos
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
