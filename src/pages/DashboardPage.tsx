

import {
  useState,
  useEffect,
  useMemo,
} from 'react';

import { AddMealCard } from '@/components/cards/AddMealCard';
import { TotalMealsCard } from '@/components/cards/TotalMealsCard';
import { Header } from '@/components/layout/Header';
import { MacroStatsBar } from '@/components/macros/MacroStatsBar';
import { MealFab } from '@/components/meals/MealFab';
import { MealsList } from '@/components/meals/MealsList';
import { MealsTable } from '@/components/meals/MealsTable';
import { AddMealModal } from '@/components/modal/AddMealModal';
import { ConfirmDeleteModal } from '@/components/modal/ConfirmDeleteModal';

import { useAuth } from '@/context/AuthContext';
import type { Meal } from '@/types/mealSummary';

import { getProfile } from '@/services/profileService';

import {
  getMeals,
  deleteMeal,
} from '@/services/mealService';

import { useMealModal } from '@/hooks/useMealModal';

interface DashboardPageProps {
  drawerId: string;
}

export function DashboardPage({
  drawerId,
}: DashboardPageProps) {
  const { user } = useAuth();

  const modal = useMealModal();

  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [caloriesGoal, setCaloriesGoal] = useState(0);

  const [deletingMeal, setDeletingMeal] =
    useState<Meal | null>(null);

  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  // Carrega a meta calórica
  async function loadProfile() {
    try {
      const data = await getProfile();

      setCaloriesGoal(
        data.healthData?.targetDietDaily ?? 0,
      );

    } catch (error) {
      console.error(error);

      setError(
        'Erro ao carregar a meta calórica.',
      );
    }
  }

  // Carrega as refeições
  async function loadMeals() {
    try {
      const data = await getMeals();

      setMeals(data);

    } catch (error) {
      console.error(error);

      setError(
        'Não foi possível carregar as refeições.',
      );

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (user) {
      loadMeals();
      loadProfile();
    }
  }, [user?.id]);

  // Refeições consumidas hoje
  const todayMeals = useMemo(() => {
    const today = new Date();

    return meals.filter((meal) => {
      const date = new Date(meal.eatTime);

      return (
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
      );
    });
  }, [meals]);

  // Resumo das refeições
  const mealsSummary = useMemo(() => {
    const today = new Date();

    const monthCount = meals.filter((meal) => {
      const date = new Date(meal.eatTime);

      return (
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
      );
    }).length;

    return {
      total: meals.length,
      thisMonth: monthCount,
      today: todayMeals.length,
    };
  }, [meals, todayMeals]);

  // Resumo nutricional diário
  const macroSummary = useMemo(() => {
    return todayMeals.reduce(
      (acc, meal) => {
        acc.carbs += meal.totals.carbs;
        acc.proteins += meal.totals.proteins;
        acc.fats += meal.totals.fats;
        acc.calories += meal.totals.calories;

        return acc;
      },
      {
        carbs: 0,
        proteins: 0,
        fats: 0,
        calories: 0,
        caloriesGoal,
      },
    );
  }, [todayMeals, caloriesGoal]);

  // Abre o formulário de edição
  function handleEditMeal(meal: Meal) {
    modal.openEdit(meal);
  }

  // Abre o modal de confirmação
  function handleRequestDelete(meal: Meal) {
    setDeletingMeal(meal);

    const dialog = document.getElementById(
      'delete-meal-modal',
    ) as HTMLDialogElement | null;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  // Exclui a refeição
  async function handleDeleteMeal() {
    if (!deletingMeal || deleting) return;

    try {
      setDeleting(true);
      setError('');

      await deleteMeal(deletingMeal.id);

      setDeletingMeal(null);

      await loadMeals();

    } catch (error) {
      console.error(error);

      setError(
        'Não foi possível excluir a refeição.',
      );

    } finally {
      setDeleting(false);
    }
  }

  if (!user) {
    return null;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center w-full h-full">
        <span className="text-gray-500">
          Carregando...
        </span>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-6 w-full max-w-[1200px] mx-auto mb-8">

        <Header
          drawerId={drawerId}
          userName={user.name}
          avatarUrl={user.avatarUrl}
        />

        {error && (
          <div className="alert alert-error">
            <span>{error}</span>

            <button
              type="button"
              className="btn btn-sm btn-ghost"
              onClick={() => setError('')}
            >
              Fechar
            </button>
          </div>
        )}

        <MacroStatsBar
          summary={macroSummary}
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6 items-stretch">

          <TotalMealsCard
            summary={mealsSummary}
          />

          <AddMealCard
            onSelectCategory={modal.openWith}
          />

        </div>

        <h2 className="text-xl font-semibold">
          Refeições de hoje
        </h2>

        {todayMeals.length === 0 ? (
          <div className="card bg-base-100 shadow-sm p-6 text-center">
            Nenhuma refeição registrada hoje.
          </div>
        ) : (
          <>
            <MealsTable
              meals={todayMeals}
              onEdit={handleEditMeal}
              onDelete={handleRequestDelete}
            />

            <MealsList
              meals={todayMeals}
              onEdit={handleEditMeal}
              onDelete={handleRequestDelete}
            />
          </>
        )}

      </div>

      <MealFab
        onSelectCategory={modal.openWith}
      />

      <AddMealModal
        open={modal.open}
        typeMeal={modal.selectedCategory}
        editingMeal={modal.editingMeal}
        onClose={modal.close}
        onSave={modal.close}
        onMealCreated={loadMeals}
      />

      <ConfirmDeleteModal
        modalId="delete-meal-modal"
        title="Excluir refeição"
        message={`Tem certeza que deseja excluir "${deletingMeal?.name || 'esta refeição'}"? Esta ação não poderá ser desfeita.`}
        onConfirm={handleDeleteMeal}
      />

    </>
  );
}
