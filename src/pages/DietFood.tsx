import { useEffect, useState } from 'react';
import { Plus } from '@phosphor-icons/react';

import { SimpleHeader } from '@/components/layout/SimpleHeader';
import { AddFoodModal } from '@/components/modal/AddFoodModal';

import { getFoods, deleteFood } from '@/services/foodService';
import type { Food } from '@/types/food';
import { ConfirmDeleteModal } from '@/components/modal/ConfirmDeleteModal';



const MODAL_ID = 'create-food-modal';
const DELETE_MODAL_ID = 'delete-food-modal';

export function DietFoodPage() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [foodToEdit, setFoodToEdit] = useState<Food | null>(null);
  const [foodToDelete, setFoodToDelete] = useState<Food | null>(null);
 

  async function loadFoods() {
    try {
      const data = await getFoods();
      setFoods(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFoods();
  }, []);

  async function handleDelete() {
  
  if (!foodToDelete) return;

  await deleteFood(foodToDelete.id);

  setFoodToDelete(null);

  await loadFoods();
}

  return (
    <div className="w-full max-w-[1200px] mx-auto">
      <SimpleHeader
        title="Dieta"
        subtitle="Gerencie seus alimentos"
      />

      {loading ? (
        <p>Carregando...</p>
      ) : (
        <div className="grid gap-4 mt-6">
          {foods.map((food) => (
            <div
              key={food.id}
              className="card bg-base-100 shadow-sm"
            >
              <div className="card-body">
                <h2 className="card-title">
                  {food.name}
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                  <span>
                    🔥 {food.caloriesPer100g} kcal
                  </span>

                  <span>
                    🍞 {food.carbsPer100g} g
                  </span>

                  <span>
                    🍗 {food.proteinPer100g} g
                  </span>

                  <span>
                    🥑 {food.fatPer100g} g
                  </span>
                </div>

                <div className="card-actions justify-end mt-4"> 
                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() => {
                          console.log("Selecionado:", food);
                          setFoodToEdit(food);

                          (
                            document.getElementById(
                              MODAL_ID,
                            ) as HTMLDialogElement
                          )?.showModal();
                        }}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-error btn-sm"
                        onClick={() => {
                          setFoodToDelete(food);

                          (
                            document.getElementById(
                              DELETE_MODAL_ID,
                            ) as HTMLDialogElement
                          )?.showModal();
                        }}
                      >
                        Excluir
                      </button>

                    </div> 

              </div>
            </div>
          ))}
        </div>
      )}

      <button
        className="btn btn-primary btn-circle btn-lg fixed bottom-6 right-6 shadow-lg z-50"
        onClick={() =>
        {  
          setFoodToEdit(null);
          (
            document.getElementById(
              MODAL_ID,
            ) as HTMLDialogElement
          )?.showModal()
        }
      }
      >
        <Plus size={24} weight="bold" />
      </button>

      <AddFoodModal
        modalId={MODAL_ID}
        onCreated={loadFoods}
        foodToEdit={foodToEdit}
      />
      <ConfirmDeleteModal
        modalId={DELETE_MODAL_ID}
        title="Excluir alimento"
        message={`Tem certeza que deseja excluir "${foodToDelete?.name}"? Esta ação não poderá ser desfeita.`}
        onConfirm={handleDelete}
      />
    </div>
  );
}