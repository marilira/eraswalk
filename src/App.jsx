import "./App.css";
import BottomNavigation from "./components/BottomNavigation";
import Header from "./components/Header";
import Motivation from "./components/Motivation";
import WalkButton from "./components/WalkButton";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./contexts/useAuth";
import Calendar from "./pages/Calendar";
import { useState } from "react";

function App() {
  const [walks, setWalks] = useState([]);
  const dateBR = new Date().toLocaleDateString("pt-BR", {
    timeZone: "America/Fortaleza",
  });
  const isConfirmedToday = walks.includes(dateBR);

  const [showDeleteOptions, setShowDeleteOptions] = useState(false);
  const [showDeleteWarning, setShowDeleteWarning] = useState(false);

  const location = useLocation();
  const isLoginPage = location.pathname === "/login";
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center text-blue-900">
        Carregando...
      </main>
    );
  }

  function handleWalk() {
    if (isConfirmedToday) return;

    const ok = window.confirm(
      "Você confirma que realizou sua caminhada de hoje?",
    );

    if (ok) {
      setWalks((currentWalks) => [...currentWalks, dateBR]);
    }
  }

  function handleWalkButton() {
    if (isConfirmedToday) {
      setShowDeleteOptions(true);
      return;
    }

    handleWalk();
  }

  function handleDeleteWalk() {
    setWalks((currentWalks) => currentWalks.filter((date) => date !== dateBR));

    setShowDeleteWarning(false);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {!isLoginPage && <Header />}

      <Routes>
        <Route
          path="/login"
          element={user ? <Navigate to="/" replace /> : <Login />}
        />
        <Route
          path="/"
          element={
            user ? (
              <main className="flex min-h-[calc(100dvh-160px)] flex-col items-center justify-center">
                <div className="w-full max-w-md">
                  <Motivation />
                  <WalkButton
                    onConfirm={handleWalkButton}
                    confirmed={isConfirmedToday}
                  />
                </div>
              </main>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/calendario"
          element={
            user ? <Calendar walks={walks} /> : <Navigate to="/login" replace />
          }
        />
      </Routes>

      {showDeleteOptions && (
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/40 px-5">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-bold text-blue-900">
              Caminhada confirmada!
            </h2>

            <p className="mt-2 text-sm text-slate-500">O que deseja fazer?</p>

            <button
              onClick={() => setShowDeleteOptions(false)}
              className="mt-5 w-full rounded-xl bg-slate-100 px-4 py-3 font-semibold text-slate-700 cursor-pointer"
            >
              Voltar
            </button>

            <button
              onClick={() => {
                setShowDeleteOptions(false);
                setShowDeleteWarning(true);
              }}
              className="mt-2 w-full rounded-xl px-4 py-3 font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
            >
              Excluir confirmação
            </button>
          </div>
        </div>
      )}

      {showDeleteWarning && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 px-5">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-bold text-slate-900">
              Excluir caminhada?
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Essa exclusão é permanente. A confirmação será removida do
              calendário. Você poderá registrar novamente se ainda estiver no
              mesmo dia.
            </p>

            <button
              onClick={() => setShowDeleteWarning(false)}
              className="mt-5 w-full rounded-xl bg-slate-100 px-4 py-3 font-semibold text-slate-700 cursor-pointer"
            >
              Cancelar
            </button>

            <button
              onClick={handleDeleteWalk}
              className="mt-2 w-full rounded-xl bg-red-600 px-4 py-3 font-semibold text-white cursor-pointer"
            >
              Sim, excluir
            </button>
          </div>
        </div>
      )}

      {!isLoginPage && <BottomNavigation />}
    </div>
  );
}

export default App;
