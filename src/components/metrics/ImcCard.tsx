import { useEffect, useState } from 'react';
import { getProfile } from '@/services/profileService';

export function ImcCard() {
  const [imc, setImc] = useState<number | null>(null);

  useEffect(() => {
    async function loadProfile() {
      const data = await getProfile();

      const weight = data.weightLog.weight;
      const height = data.weightLog.height;

      const result = weight / (height * height);

      setImc(Number(result.toFixed(2)));
    }

    loadProfile();
  }, []);

  return (
    <div className="card bg-base-100 shadow-sm p-6">
      <h2 className="text-lg font-bold">
        IMC
      </h2>

      {imc ? (
        <p className="text-3xl font-bold mt-4">
          {imc}
        </p>
      ) : (
        <p>
          Calculando...
        </p>
      )}
    </div>
  );
}