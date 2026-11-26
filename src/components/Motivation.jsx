export default function Motivation() {
  return (
    <section className="flex flex-col items-center gap-4 px-6 pb-10 text-center">
      <span className="text-5xl" role="img" aria-label="Pessoa caminhando">
        🚶‍♂️
      </span>

      <h2 className="max-w-xs text-2xl font-bold leading-tight text-blue-900">
        Que tal mais uma caminhada hoje?
      </h2>

      <p className="max-w-sm text-base leading-relaxed text-slate-500">
        Cada passo é uma conquista. Continue cuidando de você!
      </p>
    </section>
  );
}
