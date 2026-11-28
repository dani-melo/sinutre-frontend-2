
import type { MacroSummary } from '@/types/meal';

interface MacronutrientsChartProps {
  summary: MacroSummary;
}

export function MacronutrientsChart({
  summary,
}: MacronutrientsChartProps) {

  const carbsCalories = summary.carbs * 4;
  const proteinCalories = summary.proteins * 4;
  const fatCalories = summary.fats * 9;

  const totalCalories =
    carbsCalories +
    proteinCalories +
    fatCalories;

  const hasData = totalCalories > 0;

  const getPercentage = (value: number) =>
    hasData
      ? (value / totalCalories) * 100
      : 0;

  const carbsPercentage =
    getPercentage(carbsCalories);

  const proteinPercentage =
    getPercentage(proteinCalories);

  const fatPercentage =
    getPercentage(fatCalories);

  const secondLimit =
    carbsPercentage + proteinPercentage;

  const nutrients = [
    {
      label: 'Carboidratos',
      grams: summary.carbs,
      calories: carbsCalories,
      percentage: carbsPercentage,
      color: '#0ea5e9',
    },
    {
      label: 'Proteínas',
      grams: summary.proteins,
      calories: proteinCalories,
      percentage: proteinPercentage,
      color: '#22c55e',
    },
    {
      label: 'Gorduras',
      grams: summary.fats,
      calories: fatCalories,
      percentage: fatPercentage,
      color: '#f59e0b',
    },
  ];

  const chartBackground = hasData
    ? `conic-gradient(
        #0ea5e9 0% ${carbsPercentage}%,
        #22c55e ${carbsPercentage}% ${secondLimit}%,
        #f59e0b ${secondLimit}% 100%
      )`
    : undefined;

  const format = (value: number) =>
    value.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <div className="card bg-base-100 shadow-sm p-6">

      <h2 className="text-lg font-bold">
        Distribuição dos macronutrientes
      </h2>

      <p className="text-sm text-base-content/60">
        Contribuição energética dos nutrientes de hoje
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-6">

        {/* Gráfico circular */}

        <div
          className="relative w-44 h-44 rounded-full shrink-0 bg-base-200 flex items-center justify-center"
          style={{
            background: chartBackground,
          }}
          role="img"
          aria-label={`Distribuição energética:
            carboidratos ${format(carbsPercentage)}%,
            proteínas ${format(proteinPercentage)}%,
            gorduras ${format(fatPercentage)}%`}
        >

          <div className="w-[72%] h-[72%] rounded-full bg-base-100 flex flex-col items-center justify-center">

            <span className="text-xl font-bold">
              {format(totalCalories)}
            </span>

            <span className="text-xs text-base-content/60">
              kcal estimadas
            </span>

          </div>

        </div>

        {/* Legenda */}

        <div className="flex flex-col gap-4 w-full">

          {nutrients.map((nutrient) => (

            <div
              key={nutrient.label}
              className="flex items-center gap-3"
            >

              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{
                  backgroundColor: nutrient.color,
                }}
              />

              <div className="flex-1">

                <p className="text-sm font-semibold">
                  {nutrient.label}
                </p>

                <p className="text-xs text-base-content/60">
                  {format(nutrient.grams)} g
                  {' · '}
                  {format(nutrient.calories)} kcal
                </p>

              </div>

              <span className="text-sm font-bold">
                {nutrient.percentage.toLocaleString(
                  'pt-BR',
                  {
                    maximumFractionDigits: 1,
                  },
                )}%
              </span>

            </div>

          ))}

        </div>

      </div>

      {!hasData && (
        <p className="text-sm text-base-content/60 text-center mt-5">
          Nenhum macronutriente registrado hoje.
        </p>
      )}

      <p className="text-xs text-base-content/50 mt-5">
        Estimativa energética baseada em 4 kcal/g para
        carboidratos e proteínas e 9 kcal/g para gorduras.
      </p>

    </div>
  );
}
