import { useEffect, useState } from 'react';
import { getMeals } from '@/services/mealService';

export function AverageCaloriesCard() {
  const [average, setAverage] = useState<number | null>(null);

  useEffect(() => {
    async function loadMeals() {
      const meals = await getMeals();

      if (!meals.length) {
        setAverage(0);
        return;
      }

      const totalCalories = meals.reduce(
        (total: number, meal: any) => {
          return total + meal.totals.calories;
        },
        0,
      );

      const result = totalCalories / meals.length;

      setAverage(Number(result.toFixed(2)));
    }

    loadMeals();
  }, []);

  return (
    <div className="card bg-base-100 shadow-sm p-6">
      <h2 className="text-lg font-bold">
        Média Calórica
      </h2>

      {average !== null ? (
        <p className="text-3xl font-bold mt-4">
          {average} kcal
        </p>
      ) : (
        <p>
          Calculando...
        </p>
      )}
    </div>
  );
}