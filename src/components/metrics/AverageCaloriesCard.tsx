import { useEffect, useState } from 'react';
import { getMeals } from '@/services/mealService';
import { getProfile } from '@/services/profileService';

export function AverageCaloriesCard() {
  const [average, setAverage] = useState<number | null>(null);
  const [goal, setGoal] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function loadData() {
      const meals = await getMeals();
      const profile = await getProfile();

      const target = profile.healthData.targetDietDaily;

      setGoal(target);

      const today = new Date();

      const lastSevenDaysMeals = meals.filter((meal: any) => {
        const mealDate = new Date(meal.eatTime);

        const difference =
          today.getTime() - mealDate.getTime();

        const days =
          difference / (1000 * 60 * 60 * 24);

        return days <= 7;
      });

      if (!lastSevenDaysMeals.length) {
        setAverage(0);
        return;
      }

      const totalCalories = lastSevenDaysMeals.reduce(
        (total: number, meal: any) => {
          return total + meal.totals.calories;
        },
        0,
      );

      const result =
        totalCalories / 7;

      const avg = Number(result.toFixed(2));

      setAverage(avg);

      if (avg > target) {
        setMessage(
          '⚠ Você ultrapassou sua meta calórica média.'
        );
      } else {
        setMessage(
          '✅ Você está dentro da sua meta calórica média.'
        );
      }
    }

    loadData();
  }, []);

  return (
    <div className="card bg-base-100 shadow-sm p-6">
      <h2 className="text-lg font-bold">
        Média Calórica (últimos 7 dias)
      </h2>

      {average !== null && goal !== null ? (
        <>
          <p className="text-3xl font-bold mt-4">
            {average} kcal/dia
          </p>

          <p className="mt-2">
            Meta: {goal} kcal/dia
          </p>

          <p className="mt-2">
            {message}
          </p>
        </>
      ) : (
        <p>
          Calculando...
        </p>
      )}
    </div>
  );
}