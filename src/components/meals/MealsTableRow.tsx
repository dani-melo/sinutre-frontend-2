
import { MEAL_CATEGORY_BY_ID } from '@/constants/mealCategories';
import type { Meal } from '@/types/mealSummary';
import { formatDate } from '@/utils/date';

interface MealsTableRowProps {
  meal: Meal;
  onEdit?: (meal: Meal) => void;
  onDelete?: (meal: Meal) => void;
}

export function MealsTableRow({
  meal,
  onEdit,
  onDelete,
}: MealsTableRowProps) {
  const category = MEAL_CATEGORY_BY_ID[meal.type];

  return (
    <tr className="hover">
      <td className="text-center font-bold text-base-content/60">
        {meal.id}
      </td>

      <td className="font-medium">
        {meal.name}
      </td>

      <td className="font-medium">
        {formatDate(meal.eatTime)}
      </td>

      <td className="font-semibold">
        {category.label}
      </td>

      <td>
        <span className="badge badge-primary badge-outline">
          {meal.totals.calories.toFixed(1)} kcal
        </span>
      </td>

      <td>
        <div className="flex gap-2 justify-center">
          <button
            type="button"
            className="btn btn-warning btn-sm"
            onClick={() => onEdit?.(meal)}
          >
            Editar
          </button>

          <button
            type="button"
            className="btn btn-error btn-sm"
            onClick={() => onDelete?.(meal)}
          >
            Excluir
          </button>
        </div>
      </td>
    </tr>
  );
}
