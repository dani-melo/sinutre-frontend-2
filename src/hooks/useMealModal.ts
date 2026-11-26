
import { useCallback, useState } from 'react';
import type { MealCategory } from '@/types/meal';
import type { Meal } from '@/types/mealSummary';

export function useMealModal() {
  const [open, setOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] =
    useState<MealCategory | null>(null);

  const [editingMeal, setEditingMeal] =
    useState<Meal | null>(null);

  const openWith = useCallback(
    (category: MealCategory) => {
      setEditingMeal(null);
      setSelectedCategory(category);
      setOpen(true);
    },
    [],
  );

  const openEdit = useCallback((meal: Meal) => {
    setEditingMeal(meal);
    setSelectedCategory(meal.type);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    setSelectedCategory(null);
    setEditingMeal(null);
  }, []);

  return {
    open,
    selectedCategory,
    editingMeal,
    openWith,
    openEdit,
    close,
  };
}
