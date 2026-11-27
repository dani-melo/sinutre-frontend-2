
import type { MacroSummary } from '@/types/meal';

import { CaloriesProgressCard } from './CaloriesProgressCard';
import { MacronutrientsChart } from './MacronutrientsChart';

interface MacroStatsBarProps {
  summary: MacroSummary;
}

export function MacroStatsBar({
  summary,
}: MacroStatsBarProps) {
  return (
    <section className="grid grid-cols-1 xl:grid-cols-2 gap-6 w-full">

      <CaloriesProgressCard
        calories={summary.calories}
        goal={summary.caloriesGoal}
      />

      <MacronutrientsChart
        summary={summary}
      />

    </section>
  );
}
