import { useState } from "react";

function Calendar({ walks }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const monthName = currentDate.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });
  const launchDate = new Date(2026, 10, 1);
  const today = new Date();

  const isFirstMonth =
    currentDate.getFullYear() === launchDate.getFullYear() &&
    currentDate.getMonth() === launchDate.getMonth();

  const isCurrentMonth =
    currentDate.getFullYear() === today.getFullYear() &&
    currentDate.getMonth() === today.getMonth();

  function previousMonth() {
    //if (isCurrentMonth) return;

    setCurrentDate((current) => {
      return new Date(current.getFullYear(), current.getMonth() - 1, 1);
    });
  }

  function nextMonth() {
    if (isCurrentMonth) return;
    
    setCurrentDate((current) => {
      return new Date(current.getFullYear(), current.getMonth() + 1, 1);
    });
  }

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-6 px-5 py-6">
      <h1 className="text-2xl font-bold text-blue-900">Calendário</h1>

      <section className="rounded-2xl bg-white px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between">
          <button
            onClick={previousMonth}
            disabled={isFirstMonth}
            className="rounded-full p-2 text-blue-600 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
          >
            ←
          </button>

          <h2 className="text-lg font-bold capitalize text-blue-900">
            {monthName}
          </h2>

          <button
            onClick={nextMonth}
            disabled={isCurrentMonth}
            className="rounded-full p-2 text-blue-600 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
          >
            →
          </button>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-7 gap-2 text-center">
          {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((day) => (
            <span key={day} className="text-xs font-semibold text-slate-400">
              {day}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2 text-center">
          {Array.from({ length: firstDayOfMonth }).map((_, index) => (
            <span key={`empty-${index}`} />
          ))}

          {Array.from({ length: daysInMonth }).map((_, index) => {
            const day = index + 1;
            const dayDate = `${String(day).padStart(2, "0")}/${String(month + 1).padStart(2, "0")}/${year}`;
            const hasWalk = walks.includes(dayDate);

            const isToday =
              day === today.getDate() &&
              month === today.getMonth() &&
              year === today.getFullYear();

            return (
              <span
                key={day}
                className={`relative flex aspect-square items-center justify-center rounded-full text-sm font-medium ${
                  isToday
                    ? "bg-blue-600 text-white"
                    : hasWalk
                      ? "bg-blue-100 text-blue-800"
                      : "text-slate-700"
                }`}
              >
                {day}

                {hasWalk && isToday && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-white text-xs font-bold text-blue-600">
                    ✓
                  </span>
                )}
              </span>
            );
          })}
        </div>
        <div className="mt-2 flex flex-wrap justify-center gap-4 border-t border-slate-100 pt-4">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-blue-600" />
            <span className="text-xs text-slate-500">Hoje</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-blue-100" />
            <span className="text-xs text-slate-500">Caminhada</span>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Calendar;
