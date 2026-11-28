
interface CaloriesProgressCardProps {
  calories: number;
  goal: number;
}

export function CaloriesProgressCard({
  calories,
  goal,
}: CaloriesProgressCardProps) {

  const hasGoal = goal > 0;

  const percentage = hasGoal
    ? (calories / goal) * 100
    : 0;

  const progress = Math.min(
    Math.max(percentage, 0),
    100,
  );

  const exceeded = hasGoal && calories > goal;

  const reached = hasGoal && calories === goal;

  const remaining = Math.max(goal - calories, 0);

  const excess = Math.max(calories - goal, 0);

  const format = (value: number) =>
    value.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <div className="card bg-base-100 shadow-sm p-6">

      <h2 className="text-lg font-bold">
        Meta calórica diária
      </h2>

      <p className="text-sm text-base-content/60">
        Acompanhe seu consumo de hoje
      </p>

      {!hasGoal ? (

        <div className="mt-6">

          <p className="text-3xl font-bold">
            {format(calories)} kcal
          </p>

          <p className="text-sm text-base-content/60 mt-3">
            Defina sua meta calórica na página de perfil
            para acompanhar seu progresso.
          </p>

        </div>

      ) : (

        <>
          <div className="flex flex-wrap justify-between items-end gap-2 mt-6">

            <div>

              <span className={`text-3xl font-bold ${
                exceeded ? 'text-error' : 'text-primary'
              }`}>
                {format(calories)}
              </span>

              <span className="text-sm text-base-content/60 ml-2">
                / {goal.toLocaleString('pt-BR')} kcal
              </span>

            </div>

            <span className={`font-bold ${
              exceeded
                ? 'text-error'
                : reached
                  ? 'text-success'
                  : 'text-primary'
            }`}>
              {percentage.toLocaleString('pt-BR', {
                maximumFractionDigits: 1,
              })}%
            </span>

          </div>

          <progress
            className={`progress w-full h-4 mt-4 ${
              exceeded
                ? 'progress-error'
                : reached
                  ? 'progress-success'
                  : 'progress-primary'
            }`}
            value={progress}
            max={100}
            aria-label="Progresso da meta calórica diária"
          />

          <div className="flex flex-wrap justify-between gap-2 mt-4 text-sm">

            <span className="text-base-content/70">
              {exceeded
                ? 'Calorias excedidas'
                : reached
                  ? 'Meta atingida'
                  : 'Calorias restantes'}
            </span>

            <span className={`font-semibold ${
              exceeded
                ? 'text-error'
                : reached
                  ? 'text-success'
                  : 'text-base-content'
            }`}>
              {format(exceeded ? excess : remaining)} kcal
            </span>

          </div>

          <div className={`rounded-lg p-3 mt-5 text-sm ${
            exceeded
              ? 'bg-error/10 text-error'
              : reached
                ? 'bg-success/10 text-success'
                : 'bg-primary/10 text-primary'
          }`}>

            {exceeded
              ? 'Você ultrapassou sua meta calórica diária.'
              : reached
                ? 'Você atingiu sua meta calórica diária.'
                : 'Seu consumo registrado está abaixo da meta diária.'}

          </div>

        </>

      )}

    </div>
  );
}
