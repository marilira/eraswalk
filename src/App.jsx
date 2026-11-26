import './App.css'
import BottomNavigation from './components/BottomNavigation'
import Header from './components/Header'
import Motivation from './components/Motivation'
import WalkButton from './components/WalkButton'

function App() {

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="flex min-h-[calc(100dvh-160px)] flex-col items-center justify-center">
        <div className="w-full max-w-md">
          <Motivation />
          <WalkButton />
        </div>
      </main>

      <BottomNavigation />
    </div>
  )
}

export default App
