export default function WalkButton({ confirmed = false, onConfirm }) {
  return (
    <div className="px-6">
      <button
        onClick={onConfirm}
        className={`flex w-full items-center justify-center gap-2 rounded-2xl border-2 px-5 py-4 text-base font-semibold transition ${
          confirmed
            ? "border-blue-600 bg-white text-blue-600 cursor-pointer"
            : "border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-200 hover:bg-blue-700 active:scale-[0.98] cursor-pointer"
        }`}
      >
        {confirmed && <span>✓</span>}
        {confirmed ? "Caminhada confirmada!" : "Confirmar caminhada de hoje"}
      </button>
    </div>
  );
}