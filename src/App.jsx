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
                  onConfirm={handleWalk}
                  confirmed={isConfirmedToday}
                />
              </div>
            </main>
          }
        />

        <Route path="/calendario" element={<Calendar walkDate={walkDate} />} />
      </Routes>

      <BottomNavigation />
    </div>
  );
}

export default App;
