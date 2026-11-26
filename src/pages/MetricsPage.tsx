
import { useEffect, useState } from 'react';

import { ImcCard } from '@/components/metrics/ImcCard';
import { AverageCaloriesCard } from '@/components/metrics/AverageCaloriesCard';
import { WeeklyCaloriesChart } from '@/components/metrics/WeeklyCaloriesChart';
import { SimpleHeader } from '@/components/layout/SimpleHeader';

import { getMeals } from '@/services/mealService';
import { getProfile } from '@/services/profileService';

import {
  getWeeklyCalories,
  type DailyCalories,
} from '@/utils/weeklyCalories';

export function MetricsPage() {

  const [days, setDays] = useState<DailyCalories[]>([]);
  const [goal, setGoal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadMetrics() {
      try {
        const [meals, profile] = await Promise.all([
          getMeals(),
          getProfile(),
        ]);

        setDays(getWeeklyCalories(meals));

        setGoal(
          profile.healthData?.targetDietDaily ?? 0,
        );

      } catch (error) {
        console.error(error);

        setError(
          'Não foi possível carregar as métricas.',
        );

      } finally {
        setLoading(false);
      }
    }

    loadMetrics();
  }, []);

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1200px] mx-auto">

      <SimpleHeader
        title="Métricas"
        subtitle="Acompanhe seus indicadores de saúde e alimentação"
      />

      {loading ? (
        <div className="card bg-base-100 shadow-sm p-6 text-center">
          Carregando métricas...
        </div>
      ) : error ? (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            <ImcCard />

            <AverageCaloriesCard
              days={days}
              goal={goal}
            />

          </div>

          <WeeklyCaloriesChart
            days={days}
            goal={goal}
          />
        </>
      )}

    </div>
  );
}
