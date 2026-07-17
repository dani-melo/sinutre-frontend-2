import { useEffect, useState } from 'react';
import { getProfile } from '@/services/profileService';

export function ImcCard() {
  const [imc, setImc] = useState<number | null>(null);
  const [classification, setClassification] = useState('');

  useEffect(() => {
    async function loadProfile() {
      const data = await getProfile();

      const weight = data.weightLog.weight;
      const height = data.weightLog.height;

      const result = weight / (height * height);

      const value = Number(result.toFixed(2));

      setImc(value);

      if (value < 18.5) {
        setClassification('Abaixo do peso');
      } else if (value < 25) {
        setClassification('Peso normal');
      } else if (value < 30) {
        setClassification('Sobrepeso');
      } else {
        setClassification('Obesidade');
      }
    }

    loadProfile();
  }, []);

  return (
    <div className="card bg-base-100 shadow-sm p-6">
      <h2 className="text-lg font-bold">
        IMC
      </h2>

      {imc !== null ? (
        <>
          <p className="text-3xl font-bold mt-4">
            {imc}
          </p>

          <p className="mt-2">
            Faixa: {classification}
          </p>
        </>
      ) : (
        <p>
          Calculando...
        </p>
      )}
    </div>
  );
}