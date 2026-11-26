
import type { MacroSummary } from '@/types/meal';

import { MacroStat } from './MacroStat';
import { CaloriesProgressCard } from './CaloriesProgressCard';
import { MacronutrientsChart } from './MacronutrientsChart';

interface MacroStatsBarProps {
  summary: MacroSummary;
}

export function MacroStatsBar({
  summary,
}: MacroStatsBarProps) {

  const hasGoal = summary.caloriesGoal > 0;

  const exceededGoal =
    hasGoal &&
    summary.calories > summary.caloriesGoal;

  return (
    <div className="flex flex-col gap-6 w-full">

      {/* Indicadores nutricionais */}

      <section className="stats stats-vertical lg:stats-horizontal shadow-sm w-full bg-base-100">

        <MacroStat
          label="Carboidratos"
          value={summary.carbs}
          unit="g"
        />

        <MacroStat
          label="Proteínas"
          value={summary.proteins}
          unit="g"
        />

        <MacroStat
          label="Gorduras"
          value={summary.fats}
          unit="g"
        />

        <MacroStat
          label={
            hasGoal
              ? 'Calorias / Meta Diária'
              : 'Calorias'
          }
          value={summary.calories}
          unit="kcal"
          variant={
            exceededGoal
              ? 'danger'
              : 'highlight'
          }
          goal={
            hasGoal
              ? summary.caloriesGoal
              : undefined
          }
          hint={
            hasGoal
              ? 'kcal'
              : 'Meta não definida'
          }
        />

      </section>

      {/* Progresso e distribuição nutricional */}

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <CaloriesProgressCard
          calories={summary.calories}
          goal={summary.caloriesGoal}
        />

        <MacronutrientsChart
          summary={summary}
        />

      </section>

    </div>
  );
}
