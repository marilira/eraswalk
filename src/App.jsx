import './App.css'
import BottomNavigation from './components/BottomNavigation'
import Header from './components/Header'
import Motivation from './components/Motivation'
import WalkButton from './components/WalkButton'
import { useState } from 'react'

function App() {
  const [confirmed, setConfirmed] = useState(false);

  function handleWalk(){
    if (confirmed)
      return
    
    const ok = window.confirm("Você confirma que realizou sua caminhada de hoje?");

    if (ok)
      setConfirmed(true);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="flex min-h-[calc(100dvh-160px)] flex-col items-center justify-center">
        <div className="w-full max-w-md">
          <Motivation />
          <WalkButton onConfirm={handleWalk} confirmed={confirmed} />
        </div>
      </main>

      <BottomNavigation />
    </div>
  )
}

export default App
