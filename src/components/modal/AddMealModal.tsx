
import {
  useState,
  useMemo,
  useEffect,
  useRef,
} from 'react';

import type {
  FoodItem,
  MealState,
  MealCategory,
} from '@/types/meal';

import type { Meal } from '@/types/mealSummary';

import { MealItemForm } from './MealItemForm';
import { MealItemsTable } from './MealItemsTable';
import { MealMacrosSummary } from './MealMacrosSummary';
import { MealMetadataForm } from './MealMetadataForm';

import {
  createMeal,
  updateMeal,
} from '@/services/mealService';

interface AddMealModalProps {
  open: boolean;
  onClose: () => void;
  onSave: () => void;
  typeMeal: MealCategory | null;
  onMealCreated: () => Promise<void>;
  editingMeal?: Meal | null;
}

// Converte a data UTC para o horário local
function toLocalDateTime(value: string) {
  const date = new Date(value);

  const localDate = new Date(
    date.getTime() -
      date.getTimezoneOffset() * 60000,
  );

  return localDate.toISOString().slice(0, 16);
}

export function AddMealModal({
  open,
  typeMeal,
  onClose,
  onMealCreated,
  editingMeal,
}: AddMealModalProps) {

  const dialogRef = useRef<HTMLDialogElement>(null);

  const [meal, setMeal] = useState<MealState>({
    description: '',
    type: '',
    eatTime: '',
  });

  const [items, setItems] = useState<FoodItem[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const isEditing = Boolean(editingMeal);

  // Carrega os dados da refeição
  useEffect(() => {
    if (!open) return;

    setError('');

    if (editingMeal) {
      setMeal({
        description: editingMeal.name ?? '',
        type: editingMeal.type,
        eatTime: toLocalDateTime(
          editingMeal.eatTime,
        ),
      });

      setItems(
        editingMeal.items.map((item) => ({
          id: item.foodId,
          foodId: item.foodId,
          name: item.food.name,
          grams: item.foodG,

          calories:
            item.food.caloriesPer100g *
            item.foodG / 100,

          carbs:
            item.food.carbsPer100g *
            item.foodG / 100,

          protein:
            item.food.proteinPer100g *
            item.foodG / 100,

          fat:
            item.food.fatPer100g *
            item.foodG / 100,
        })),
      );

    } else {
      setMeal({
        description: '',
        type: typeMeal ?? '',
        eatTime: toLocalDateTime(
          new Date().toISOString(),
        ),
      });

      setItems([]);
    }
  }, [open, typeMeal, editingMeal]);

  // Controla a abertura e o fechamento do modal
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && typeMeal) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open, typeMeal]);

  // Adiciona um alimento
  function handleAddItem(item: FoodItem) {
    setError('');

    if (
      !Number.isFinite(item.grams) ||
      item.grams <= 0
    ) {
      setError('Informe uma quantidade válida.');
      return;
    }

    setItems((current) => {
      const existing = current.find(
        (x) => x.foodId === item.foodId,
      );

      // Agrupa alimentos repetidos
      if (existing) {
        return current.map((x) =>
          x.foodId === item.foodId
            ? {
                ...x,
                grams: x.grams + item.grams,
                calories:
                  x.calories + item.calories,
                carbs: x.carbs + item.carbs,
                protein: x.protein + item.protein,
                fat: x.fat + item.fat,
              }
            : x,
        );
      }

      return [
        ...current,
        {
          ...item,
          id: item.foodId,
        },
      ];
    });
  }

  // Remove um alimento
  function handleRemoveItem(item: FoodItem) {
    setItems((current) =>
      current.filter(
        (x) => x.id !== item.id,
      ),
    );
  }

  // Atualiza a quantidade e os nutrientes
  function handleQuantityChange(
    id: number,
    grams: number,
  ) {
    if (
      !Number.isFinite(grams) ||
      grams <= 0
    ) return;

    setItems((current) =>
      current.map((item) => {
        if (item.id !== id) return item;

        const factor = grams / item.grams;

        return {
          ...item,
          grams,
          calories: item.calories * factor,
          carbs: item.carbs * factor,
          protein: item.protein * factor,
          fat: item.fat * factor,
        };
      }),
    );
  }

  // Cadastra ou atualiza a refeição
  async function handleSaveMeal() {
    if (saving) return;

    setError('');

    if (
      !meal.type ||
      !meal.eatTime ||
      Number.isNaN(
        new Date(meal.eatTime).getTime(),
      )
    ) {
      setError(
        'Informe a categoria, a data e o horário.',
      );
      return;
    }

    if (items.length === 0) {
      setError(
        'Adicione pelo menos um alimento.',
      );
      return;
    }

    const payload = {
      ...meal,

      eatTime: new Date(
        meal.eatTime,
      ).toISOString(),

      items: items.map((item) => ({
        foodId: item.foodId,
        grams: item.grams,
      })),
    };

    try {
      setSaving(true);

      if (editingMeal) {
        await updateMeal(
          editingMeal.id,
          payload,
        );
      } else {
        await createMeal(payload);
      }

      await onMealCreated();

      onClose();

    } catch (error) {
      console.error(error);

      setError(
        'Não foi possível salvar a refeição.',
      );

    } finally {
      setSaving(false);
    }
  }

  // Calcula o resumo nutricional
  const macros = useMemo(
    () =>
      items.reduce(
        (acc, item) => {
          acc.carbs += item.carbs;
          acc.proteins += item.protein;
          acc.fats += item.fat;
          acc.calories += item.calories;

          return acc;
        },
        {
          carbs: 0,
          proteins: 0,
          fats: 0,
          calories: 0,
          caloriesGoal: 0,
        },
      ),
    [items],
  );

  return (
    <dialog
      ref={dialogRef}
      id="meal-form-modal"
      className="modal"
      aria-labelledby="meal-modal-title"
      onCancel={(event) => {
        event.preventDefault();

        if (!saving) {
          onClose();
        }
      }}
    >
      {open && typeMeal && (
        <div className="modal-box max-w-6xl">

          <h3
            id="meal-modal-title"
            className="font-bold text-lg mb-6"
          >
            {isEditing
              ? 'Editar refeição'
              : 'Adicionar refeição'}
          </h3>

          {error && (
            <div className="alert alert-error mb-4">
              <span>{error}</span>
            </div>
          )}

          <MealMacrosSummary
            macros={macros}
          />

          <MealMetadataForm
            meal={meal}
            setMeal={setMeal}
            isEditing={isEditing}
          />

          <div className="mb-4">

            <h3 className="text-lg font-semibold mb-4">
              Itens da refeição
            </h3>

            <MealItemForm
              onAdd={handleAddItem}
            />

          </div>

          <MealItemsTable
            items={items}
            onRemove={handleRemoveItem}
            onQuantityChange={
              handleQuantityChange
            }
          />

          <div className="modal-action">

            <button
              type="button"
              className="btn"
              onClick={onClose}
              disabled={saving}
            >
              Cancelar
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSaveMeal}
              disabled={saving}
            >
              {saving
                ? 'Salvando...'
                : 'Salvar'}
            </button>

          </div>
        </div>
      )}
    </dialog>
  );
}
