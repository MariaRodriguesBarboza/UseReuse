import React, { useState } from "react";
import { auth, db, storage } from "../config/firebase";
import {
  updateProfile,
  updatePassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, User, Lock, Save, Loader2 } from "lucide-react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, updateDoc } from "firebase/firestore";

export default function ConfiguracoesPerfil() {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");
  const [novoArquivo, setNovoArquivo] = useState(null);
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleImagemChange = (e) => {
    if (e.target.files[0]) {
      setNovoArquivo(e.target.files[0]);
      setPhotoURL(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSaveProfile = async () => {
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      let urlAtualizada = photoURL;

      if (novoArquivo) {
        const storageRef = ref(storage, `usuarios/${user.uid}/${novoArquivo.name}`);
        await uploadBytes(storageRef, novoArquivo);
        urlAtualizada = await getDownloadURL(storageRef);
      }

      await updateProfile(user, {
        displayName: displayName.trim(),
        photoURL: urlAtualizada,
      });

      await updateDoc(doc(db, "usuarios", user.uid), {
        nome: displayName.trim(),
        fotoURL: urlAtualizada,
      });

      setNovoArquivo(null);
      setSuccessMsg("Perfil atualizado com sucesso!");
    } catch (error) {
      setErrorMsg("Erro ao atualizar o perfil: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async () => {
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      await updatePassword(user, newPassword);
      setSuccessMsg("Senha atualizada com sucesso!");
      setNewPassword("");
    } catch (error) {
      if (error.code === "auth/requires-recent-login") {
        setErrorMsg(
          "Por segurança, faça login novamente antes de alterar a senha."
        );
      } else {
        setErrorMsg("Erro ao alterar senha: " + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    try {
      await sendPasswordResetEmail(auth, user.email);
      setSuccessMsg("E-mail de redefinição de senha enviado!");
    } catch (error) {
      setErrorMsg("Erro ao enviar e-mail: " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 transition-colors duration-300 py-10 px-6">
      <div className="max-w-2xl mx-auto bg-white dark:bg-neutral-800 rounded-2xl shadow-md border border-gray-100 dark:border-neutral-700 p-8 md:p-10">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate("/perfil")}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </button>
          <h1 className="text-2xl font-bold text-rose-600 dark:text-rose-400">
            ⚙️ Configurações de Perfil
          </h1>
        </div>

        {user ? (
          <div className="space-y-8">
            {/* Dados do usuário */}
            <div>
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-rose-500" /> Informações pessoais
              </h2>

              <div className="flex flex-col items-center mb-4">
                <div className="relative w-24 h-24 mb-4">
                  <img
                    src={photoURL || "/placeholder.png"}
                    alt="Foto do perfil"
                    className="w-24 h-24 rounded-full object-cover border border-gray-300 dark:border-neutral-700"
                  />
                  <label className="absolute bottom-0 right-0 bg-rose-600 text-white rounded-full p-1 cursor-pointer hover:bg-rose-700 transition">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImagemChange}
                    />
                    <span className="text-xs">✎</span>
                  </label>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-1">Nome de exibição</label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                <button
                  onClick={handleSaveProfile}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-rose-600 text-white rounded-lg font-medium hover:bg-rose-700 transition shadow-md disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Salvando...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      Salvar Alterações
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Alterar senha */}
            <div>
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5 text-rose-500" /> Segurança
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-1">Nova senha</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Digite a nova senha"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={handleChangePassword}
                    disabled={loading || !newPassword}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-rose-600 text-white rounded-lg font-medium hover:bg-rose-700 transition shadow-md disabled:opacity-60"
                  >
                    <Lock className="w-5 h-5" />
                    Atualizar Senha
                  </button>

                  <button
                    onClick={handleForgotPassword}
                    className="px-6 py-3 bg-gray-200 dark:bg-neutral-700 text-gray-800 dark:text-gray-100 rounded-lg hover:bg-gray-300 dark:hover:bg-neutral-600 transition font-medium shadow-sm"
                  >
                    Enviar E-mail de Redefinição
                  </button>
                </div>
              </div>
            </div>

            {/* Mensagens de retorno */}
            {(successMsg || errorMsg) && (
              <div
                className={`mt-6 p-3 text-center rounded-lg ${
                  successMsg
                    ? "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-200"
                    : "bg-red-100 text-red-700 dark:bg-red-800 dark:text-red-200"
                }`}
              >
                {successMsg || errorMsg}
              </div>
            )}
          </div>
        ) : (
          <p className="text-center text-gray-600 dark:text-gray-300">
            Faça login para acessar as configurações.
          </p>
        )}
      </div>
    </div>
  );
}
