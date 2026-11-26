import { NavLink } from 'react-router-dom';

export default function BottomNavigation() {
  return (
    <nav className="fixed bottom-0 left-0 z-10 w-full border-t border-slate-200 bg-white px-6 py-3">
      <div className="mx-auto flex max-w-md items-center justify-around">
        <NavLink to="/" className="flex flex-col items-center gap-1 text-blue-600 cursor-pointer">
          <span className="text-xl">🏠</span>
          <span className="text-xs font-semibold">Início</span>
        </NavLink>

        <NavLink to="/calendario" className="flex flex-col items-center gap-1 text-slate-400 transition hover:text-blue-600 cursor-pointer">
          <span className="text-xl">📅</span>
          <span className="text-xs font-medium">Calendário</span>
        </NavLink>
      </div>
    </nav>
  );
}