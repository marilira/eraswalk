export default function Header({ onLogout }) {
  return (
    <header className="flex items-center justify-between px-5 py-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-blue-900">
          ErasWalk
        </h1>
        <p className="text-xs font-medium text-slate-500">Cada passo conta.</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-blue-500" />
          <span className="text-xs font-semibold text-blue-700">Conectado</span>
        </div>

        <button
          onClick={onLogout}
          className="text-sm font-semibold text-slate-500 transition hover:text-red-600 cursor-pointer"
        >
          Sair
        </button>
      </div>
    </header>
  );
}
