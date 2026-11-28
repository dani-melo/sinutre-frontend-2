
import type { Meal } from '@/types/mealSummary';

export interface DailyCalories {
  date: string;
  label: string;
  calories: number;
  mealCount: number;
}

function getLocalDateKey(date: Date) {
  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1,
  ).padStart(2, '0');

  const day = String(
    date.getDate(),
  ).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export function getWeeklyCalories(
  meals: Meal[],
): DailyCalories[] {
  const today = new Date();

  today.setHours(0, 0, 0, 0);

  const days: DailyCalories[] = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);

    date.setDate(today.getDate() - i);

    days.push({
      date: getLocalDateKey(date),

      label: date.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
      }),

      calories: 0,
      mealCount: 0,
    });
  }

  for (const meal of meals) {
    const mealDate = new Date(meal.eatTime);

    if (
      Number.isNaN(mealDate.getTime()) ||
      mealDate.getTime() > Date.now()
    ) {
      continue;
    }

    const key = getLocalDateKey(mealDate);

    const day = days.find(
      (item) => item.date === key,
    );

    if (day) {
      day.calories += meal.totals.calories;
      day.mealCount += 1;
    }
  }

  return days;
}
