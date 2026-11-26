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

      <section>{/* Dias da semana e dias do mês */}</section>
    </main>
  );
}

export default Calendar;
