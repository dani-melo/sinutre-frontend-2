import { ImcCard } from '@/components/metrics/ImcCard';
import { AverageCaloriesCard } from '@/components/metrics/AverageCaloriesCard';

export function MetricsPage() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-[1200px]">
      <h1 className="text-2xl font-bold">
        Métricas
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <ImcCard />

        <AverageCaloriesCard />

      </div>
    </div>
  );
}