
import {
  useEffect,
  useMemo,
  useState,
} from 'react';

import { Link } from 'react-router-dom';
import { ArrowLeft } from '@phosphor-icons/react';

import { SimpleHeader } from '@/components/layout/SimpleHeader';

import { MealsTable } from '@/components/meals/MealsTable';
import { MealsList } from '@/components/meals/MealsList';

import { AddMealModal } from '@/components/modal/AddMealModal';
import { ConfirmDeleteModal } from '@/components/modal/ConfirmDeleteModal';

import { useMealModal } from '@/hooks/useMealModal';

import {
  getMeals,
  deleteMeal,
} from '@/services/mealService';

import type { Meal } from '@/types/mealSummary';

// Converte a data para o formato local YYYY-MM-DD
function getLocalDate(value: string) {
  const date = new Date(value);

  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1,
  ).padStart(2, '0');

  const day = String(
    date.getDate(),
  ).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export function MealHistoryPage() {

  const modal = useMealModal();

  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [category, setCategory] = useState('');

  const [deletingMeal, setDeletingMeal] =
    useState<Meal | null>(null);

  const [deleting, setDeleting] = useState(false);

  // Carrega todas as refeições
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
    loadMeals();
  }, []);

  const invalidPeriod = Boolean(
    startDate &&
    endDate &&
    startDate > endDate,
  );

  // Aplica os filtros
  const filteredMeals = useMemo(() => {

    if (invalidPeriod) return [];

    return meals
      .filter((meal) => {

        const mealDate = getLocalDate(
          meal.eatTime,
        );

        const matchesStart =
          !startDate ||
          mealDate >= startDate;

        const matchesEnd =
          !endDate ||
          mealDate <= endDate;

        const matchesCategory =
          !category ||
          meal.type === category;

        return (
          matchesStart &&
          matchesEnd &&
          matchesCategory
        );
      })
      .sort(
        (a, b) =>
          new Date(b.eatTime).getTime() -
          new Date(a.eatTime).getTime(),
      );

  }, [
    meals,
    startDate,
    endDate,
    category,
    invalidPeriod,
  ]);

  // Calcula as calorias do período filtrado
  const totalCalories = useMemo(
    () =>
      filteredMeals.reduce(
        (total, meal) =>
          total + meal.totals.calories,
        0,
      ),
    [filteredMeals],
  );

  function clearFilters() {
    setStartDate('');
    setEndDate('');
    setCategory('');
  }

  // Abre o formulário de edição
  function handleEditMeal(meal: Meal) {
    modal.openEdit(meal);
  }

  // Solicita confirmação de exclusão
  function handleRequestDelete(meal: Meal) {
    setDeletingMeal(meal);

    const dialog = document.getElementById(
      'history-delete-meal-modal',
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

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1200px] mx-auto mb-8">

      <div>
        <Link
          to="/"
          className="btn btn-ghost btn-sm mb-3"
        >
          <ArrowLeft size={18} />
          Voltar ao início
        </Link>

        <SimpleHeader
          title="Histórico de refeições"
          subtitle="Consulte e gerencie suas refeições cadastradas"
        />
      </div>

      {error && (
        <div className="alert alert-error">

          <span>{error}</span>

          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setError('')}
          >
            Fechar
          </button>

        </div>
      )}

      {/* Resumo das refeições */}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        <div className="card bg-base-100 shadow-sm p-6">

          <h2 className="text-sm font-semibold text-base-content/60">
            Refeições no período
          </h2>

          <p className="text-4xl font-bold mt-2">
            {filteredMeals.length}
          </p>

          <p className="text-sm text-base-content/50 mt-2">
            {meals.length} refeições cadastradas
          </p>

        </div>

        <div className="card bg-base-100 shadow-sm p-6">

          <h2 className="text-sm font-semibold text-base-content/60">
            Calorias no período
          </h2>

          <p className="text-4xl font-bold text-primary mt-2">

            {totalCalories.toLocaleString(
              'pt-BR',
              {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              },
            )}

            <span className="text-sm font-normal ml-2">
              kcal
            </span>

          </p>

        </div>

      </div>

      {/* Filtros */}

      <div className="card bg-base-100 shadow-sm p-6">

        <h2 className="text-lg font-bold mb-4">
          Filtrar refeições
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">

          <div className="flex flex-col gap-2">

            <label
              htmlFor="start-date"
              className="text-sm font-medium"
            >
              Data inicial
            </label>

            <input
              id="start-date"
              type="date"
              className="input input-bordered w-full"
              value={startDate}
              onChange={(event) =>
                setStartDate(event.target.value)
              }
            />

          </div>

          <div className="flex flex-col gap-2">

            <label
              htmlFor="end-date"
              className="text-sm font-medium"
            >
              Data final
            </label>

            <input
              id="end-date"
              type="date"
              className="input input-bordered w-full"
              value={endDate}
              onChange={(event) =>
                setEndDate(event.target.value)
              }
            />

          </div>

          <div className="flex flex-col gap-2">

            <label
              htmlFor="meal-category"
              className="text-sm font-medium"
            >
              Categoria
            </label>

            <select
              id="meal-category"
              className="select select-bordered w-full"
              value={category}
              onChange={(event) =>
                setCategory(event.target.value)
              }
            >

              <option value="">
                Todas
              </option>

              <option value="breakfast">
                Café da manhã
              </option>

              <option value="lunch">
                Almoço
              </option>

              <option value="snack">
                Lanche
              </option>

              <option value="dinner">
                Jantar
              </option>

            </select>

          </div>

          <button
            type="button"
            className="btn btn-outline w-full"
            onClick={clearFilters}
          >
            Limpar filtros
          </button>

        </div>

        {invalidPeriod && (
          <p className="text-error text-sm mt-4">
            A data inicial não pode ser posterior
            à data final.
          </p>
        )}

      </div>

      {/* Listagem */}

      <h2 className="text-xl font-semibold">
        Refeições cadastradas
      </h2>

      {loading ? (

        <div className="card bg-base-100 shadow-sm p-6 text-center">
          Carregando refeições...
        </div>

      ) : filteredMeals.length === 0 ? (

        <div className="card bg-base-100 shadow-sm p-6 text-center">

          {invalidPeriod
            ? 'Corrija o período informado.'
            : 'Nenhuma refeição encontrada.'}

        </div>

      ) : (

        <>
          <MealsTable
            meals={filteredMeals}
            onEdit={handleEditMeal}
            onDelete={handleRequestDelete}
          />

          <MealsList
            meals={filteredMeals}
            onEdit={handleEditMeal}
            onDelete={handleRequestDelete}
          />
        </>

      )}

      {/* Formulário de edição */}

      <AddMealModal
        open={modal.open}
        typeMeal={modal.selectedCategory}
        editingMeal={modal.editingMeal}
        onClose={modal.close}
        onSave={modal.close}
        onMealCreated={loadMeals}
      />

      {/* Confirmação de exclusão */}

      <ConfirmDeleteModal
        modalId="history-delete-meal-modal"
        title="Excluir refeição"
        message={`Tem certeza que deseja excluir "${deletingMeal?.name || 'esta refeição'}"? Esta ação não poderá ser desfeita.`}
        onConfirm={handleDeleteMeal}
      />

    </div>
  );
}
