
import { api } from '@/lib/api';

export interface MealPayload {
  type: string;
  eatTime: string;
  description?: string;

  items: {
    foodId: number;
    grams: number;
  }[];
}

// Cadastrar refeição
export async function createMeal(meal: MealPayload) {
  return api.post('/meals', meal);
}

// Listar refeições
export async function getMeals() {
  const response = await api.get('/meals');

  return response.data;
}

// Atualizar refeição
export async function updateMeal(
  id: number,
  meal: MealPayload,
) {
  return api.put(`/meals/${id}`, meal);
}

// Excluir refeição
export async function deleteMeal(id: number) {
  return api.delete(`/meals/${id}`);
}
