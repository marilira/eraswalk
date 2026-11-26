import "./App.css";
import BottomNavigation from "./components/BottomNavigation";
import Header from "./components/Header";
import Motivation from "./components/Motivation";
import WalkButton from "./components/WalkButton";
import { Routes, Route } from "react-router-dom";
import Calendar from "./pages/Calendar";
import { useState } from "react";

function App() {
  const [confirmed, setConfirmed] = useState(false);
  const [walkDate, setWalkDate] = useState(null);
  const dateBR = new Date().toLocaleDateString("pt-BR", {
    timeZone: "America/Fortaleza",
  });
  const isConfirmedToday = confirmed && walkDate === dateBR;

  const [showDeleteOptions, setShowDeleteOptions] = useState(false);
  const [showDeleteWarning, setShowDeleteWarning] = useState(false);

  function handleWalk() {
    if (isConfirmedToday) return;

    const ok = window.confirm(
      "Você confirma que realizou sua caminhada de hoje?",
    );

    if (ok) {
      setConfirmed(true);
      setWalkDate(dateBR);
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
    setConfirmed(false);
    setWalkDate(null);
    setShowDeleteWarning(false);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <main className="flex min-h-[calc(100dvh-160px)] flex-col items-center justify-center">
              <div className="w-full max-w-md">
                <Motivation />
                <WalkButton
                  onConfirm={handleWalkButton}
                  confirmed={isConfirmedToday}
                />
              </div>
            </main>
          }
        />

        <Route path="/calendario" element={<Calendar walkDate={walkDate} />} />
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

      <BottomNavigation />
    </div>
  );
}

export default App;
