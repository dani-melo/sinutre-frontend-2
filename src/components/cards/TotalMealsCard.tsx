
import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import type { MealsSummary } from '@/types/meal';

interface TotalMealsCardProps {
  summary: MealsSummary;
}

export function TotalMealsCard({
  summary,
}: TotalMealsCardProps) {
  return (
    <Link
      to="/meals"
      aria-label="Visualizar todas as refeições"
      className="card bg-base-100 shadow-sm cursor-pointer group transition-all duration-200 hover:shadow-lg hover:-translate-y-1 focus-visible:outline focus-visible:outline-primary"
    >
      <div className="card-body justify-center items-center text-center py-10">

        <h2 className="card-title text-base-content/70 text-sm mb-2">
          Total de Refeições
        </h2>

        <div className="text-4xl lg:text-6xl font-black">
          {summary.total}
        </div>

        <p className="text-sm font-medium text-base-content/50 mt-2">
          {summary.thisMonth} neste mês / {summary.today} hoje
        </p>

        <div className="flex items-center gap-2 text-primary text-sm font-medium mt-3">

          Ver todas as refeições

          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />

        </div>
      </div>
    </Link>
  );
}
