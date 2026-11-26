import { useState } from "react";

function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 10, 26));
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
    setCurrentDate((current) => {
      return new Date(current.getFullYear(), current.getMonth() - 1, 1);
    });
  }

  function nextMonth() {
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

      <section>
        <div className="flex items-center justify-between">
          <button
            onClick={previousMonth}
            disabled={isFirstMonth}
            className="rounded-full p-2 text-blue-600 hover:bg-blue-50 cursor-pointer"
          >
            ←
          </button>

          <h2 className="text-lg font-bold capitalize text-blue-900">
            {monthName}
          </h2>

          <button
            onClick={nextMonth}
            disabled={isCurrentMonth}
            className="rounded-full p-2 text-blue-600 hover:bg-blue-50 cursor-pointer"
          >
            →
          </button>
        </div>
      </section>

      <section>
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

            return (
              <span
                key={day}
                className="flex aspect-square items-center justify-center rounded-full text-sm text-slate-700"
              >
                {day}
              </span>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default Calendar;
