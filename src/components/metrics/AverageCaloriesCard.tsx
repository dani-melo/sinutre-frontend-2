
import type { DailyCalories } from '@/utils/weeklyCalories';

interface AverageCaloriesCardProps {
  days: DailyCalories[];
  goal: number;
}

export function AverageCaloriesCard({
  days,
  goal,
}: AverageCaloriesCardProps) {

  const totalCalories = days.reduce(
    (total, day) => total + day.calories,
    0,
  );

  const registeredDays = days.filter(
    (day) => day.mealCount > 0,
  ).length;

  const average =
    days.length > 0
      ? totalCalories / days.length
      : 0;

  const hasGoal = goal > 0;

  const exceededGoal =
    hasGoal && average > goal;

  return (
    <div className="card bg-base-100 shadow-sm p-6">

      <h2 className="text-lg font-bold">
        Média Calórica
      </h2>

      <p className="text-sm text-base-content/60">
        Últimos 7 dias
      </p>

      {registeredDays === 0 ? (
        <p className="mt-4 text-base-content/60">
          Nenhuma refeição registrada neste período.
        </p>
      ) : (
        <>
          <p className="text-4xl font-bold mt-4">
            {average.toLocaleString('pt-BR', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}

            <span className="text-sm font-normal ml-2">
              kcal/dia
            </span>
          </p>

          <p className="mt-3">
            {hasGoal
              ? `Meta: ${goal.toLocaleString('pt-BR')} kcal/dia`
              : 'Meta calórica não definida.'}
          </p>

          {hasGoal && registeredDays === days.length && (
            <p className={`mt-2 font-medium ${
              exceededGoal
                ? 'text-error'
                : 'text-success'
            }`}>
              {exceededGoal
                ? 'Você ultrapassou sua meta calórica média.'
                : 'Você está dentro da sua meta calórica média.'}
            </p>
          )}
        </>
      )}

      <p className="text-sm text-base-content/60 mt-4">
        Dias com refeições registradas:
        {' '}{registeredDays} de 7.
      </p>

      {registeredDays > 0 && registeredDays < 7 && (
        <p className="text-xs text-base-content/60 mt-2">
          Média parcial: dias sem registros entram
          no cálculo com zero calorias.
        </p>
      )}

    </div>
  );
}
