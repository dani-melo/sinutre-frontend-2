
import type { DailyCalories } from '@/utils/weeklyCalories';

interface WeeklyCaloriesChartProps {
  days: DailyCalories[];
  goal: number;
}

export function WeeklyCaloriesChart({
  days,
  goal,
}: WeeklyCaloriesChartProps) {

  const highestValue = Math.max(
    ...days.map((day) => day.calories),
    goal,
    100,
  );

  const maxValue =
    Math.ceil(highestValue / 400) * 400;

  const goalPercentage =
    (goal / maxValue) * 100;

  const ticks = [
    maxValue,
    maxValue * 0.75,
    maxValue * 0.5,
    maxValue * 0.25,
    0,
  ];

  return (
    <div className="card bg-base-100 shadow-sm p-6">

      <h2 className="text-lg font-bold">
        Consumo calórico semanal
      </h2>

      <p className="text-sm text-base-content/60 mb-6">
        Calorias consumidas nos últimos 7 dias
      </p>

      <div className="overflow-x-auto">

        <div className="min-w-[420px]">

          <div className="flex gap-3">

            <div className="flex flex-col justify-between h-64 text-xs text-base-content/60 text-right">
              {ticks.map((tick) => (
                <span key={tick}>
                  {tick.toLocaleString('pt-BR')}
                </span>
              ))}
            </div>

            <div className="relative flex-1 h-64 border-b border-l border-base-300">

              {[0, 25, 50, 75, 100].map((position) => (
                <div
                  key={position}
                  className="absolute w-full border-t border-base-200"
                  style={{ bottom: `${position}%` }}
                />
              ))}

              {goal > 0 && (
                <div
                  className="absolute w-full border-t-2 border-dashed border-error z-10 pointer-events-none"
                  style={{
                    bottom: `${goalPercentage}%`,
                  }}
                />
              )}

              <div className="relative flex items-end justify-around h-full gap-2 px-3">

                {days.map((day) => {
                  const percentage =
                    (day.calories / maxValue) * 100;

                  const exceeded =
                    goal > 0 && day.calories > goal;

                  return (
                    <div
                      key={day.date}
                      className="relative flex-1 h-full flex items-end justify-center group"
                      tabIndex={0}
                      aria-label={`${day.label}: ${day.calories.toFixed(2)} kcal`}
                    >

                      <div
                        className={`w-full max-w-12 rounded-t-md transition-opacity hover:opacity-80 ${
                          exceeded
                            ? 'bg-error'
                            : 'bg-primary'
                        }`}
                        style={{
                          height: `${percentage}%`,
                        }}
                      />

                      <div className="absolute bottom-full mb-1 hidden group-hover:block group-focus:block bg-neutral text-neutral-content text-xs p-2 rounded-md whitespace-nowrap z-20">
                        {day.calories.toLocaleString('pt-BR', {
                          maximumFractionDigits: 2,
                        })} kcal
                      </div>

                    </div>
                  );
                })}

              </div>

            </div>
          </div>

          <div className="flex ml-12 mt-3 justify-around text-xs text-base-content/60">

            {days.map((day) => (
              <span key={day.date}>
                {day.label}
              </span>
            ))}

          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-5 mt-6 text-sm">

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-primary" />
          Consumo diário
        </div>

        {goal > 0 && (
          <>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-error" />
              Meta ultrapassada
            </div>

            <div className="flex items-center gap-2">
              <span className="w-5 border-t-2 border-dashed border-error" />
              Meta diária
            </div>
          </>
        )}

      </div>
    </div>
  );
}
