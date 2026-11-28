
import type { FoodItem } from '@/types/meal';

interface MealItemsTableProps {
  items: FoodItem[];
  onRemove?: (item: FoodItem) => void;
  onQuantityChange?: (
    id: number,
    grams: number,
  ) => void;
}

export function MealItemsTable({
  items,
  onRemove,
  onQuantityChange,
}: MealItemsTableProps) {
  return (
    <div className="overflow-x-auto mb-6">
      <table className="table table-zebra">
        <thead>
          <tr>
            <th>Alimento</th>
            <th>Quantidade (g)</th>
            <th>Calorias</th>
            <th>Carboidratos</th>
            <th>Proteínas</th>
            <th>Gordura</th>
            <th />
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>

              <td>
                {onQuantityChange ? (
                  <input
                    type="number"
                    min="0.01"
                    step="any"
                    className="input input-bordered input-sm w-24"
                    value={item.grams}
                    onChange={(e) => {
                      const grams = Number(e.target.value);

                      if (
                        Number.isFinite(grams) &&
                        grams > 0
                      ) {
                        onQuantityChange(
                          item.id,
                          grams,
                        );
                      }
                    }}
                  />
                ) : (
                  `${item.grams} g`
                )}
              </td>

              <td>
                <span className="badge badge-outline badge-primary">
                  {item.calories.toFixed(1)} kcal
                </span>
              </td>

              <td>{item.carbs.toFixed(1)} g</td>
              <td>{item.protein.toFixed(1)} g</td>
              <td>{item.fat.toFixed(1)} g</td>

              <td>
                <button
                  type="button"
                  onClick={() => onRemove?.(item)}
                  className="btn btn-ghost btn-xs text-error"
                >
                  Remover
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

