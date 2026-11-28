
import { useEffect, useState } from 'react';
import { getProfile } from '@/services/profileService';

function classifyImc(imc: number) {
  if (imc < 18.5) {
    return {
      label: 'Abaixo do peso',
      color: 'text-info',
    };
  }

  if (imc < 25) {
    return {
      label: 'Peso normal',
      color: 'text-success',
    };
  }

  if (imc < 30) {
    return {
      label: 'Sobrepeso',
      color: 'text-warning',
    };
  }

  if (imc < 35) {
    return {
      label: 'Obesidade grau I',
      color: 'text-error',
    };
  }

  if (imc < 40) {
    return {
      label: 'Obesidade grau II',
      color: 'text-error',
    };
  }

  return {
    label: 'Obesidade grau III',
    color: 'text-error',
  };
}

export function ImcCard() {
  const [imc, setImc] = useState<number | null>(null);
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await getProfile();

        const currentWeight = Number(
          data.weightLog?.weight ?? 0,
        );

        const currentHeight = Number(
          data.weightLog?.height ?? 0,
        );

        if (
          !Number.isFinite(currentWeight) ||
          !Number.isFinite(currentHeight) ||
          currentWeight <= 0 ||
          currentHeight <= 0
        ) {
          return;
        }

        // Aceita altura em metros ou centímetros
        const heightInMeters =
          currentHeight > 3
            ? currentHeight / 100
            : currentHeight;

        const result =
          currentWeight /
          (heightInMeters * heightInMeters);

        setWeight(currentWeight);
        setHeight(heightInMeters);
        setImc(result);

      } catch (error) {
        console.error(error);
        setError('Não foi possível calcular o IMC.');
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  const classification =
    imc !== null ? classifyImc(imc) : null;

  return (
    <div className="card bg-base-100 shadow-sm p-6">

      <h2 className="text-lg font-bold">
        Índice de Massa Corporal (IMC)
      </h2>

      {loading ? (
        <p className="mt-4">
          Calculando...
        </p>
      ) : error ? (
        <p className="text-error mt-4">
          {error}
        </p>
      ) : imc === null ? (
        <p className="mt-4 text-base-content/60">
          Cadastre seu peso e sua altura no perfil
          para visualizar o IMC.
        </p>
      ) : (
        <>
          <p className="text-4xl font-bold mt-4">
            {imc.toLocaleString('pt-BR', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>

          <p className={`mt-2 font-semibold ${classification?.color}`}>
            {classification?.label}
          </p>

          <div className="flex w-full h-2 rounded-full overflow-hidden mt-4">
            <div className="flex-1 bg-sky-400" />
            <div className="flex-1 bg-green-500" />
            <div className="flex-1 bg-yellow-400" />
            <div className="flex-1 bg-orange-500" />
            <div className="flex-1 bg-red-500" />
          </div>

          <div className="flex flex-wrap gap-4 mt-4 text-sm text-base-content/70">
            <span>
              Peso: {weight.toLocaleString('pt-BR')} kg
            </span>

            <span>
              Altura: {height.toLocaleString('pt-BR', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })} m
            </span>
          </div>

          <p className="text-xs text-base-content/50 mt-4">
            Indicador de referência para adultos.
            Não substitui uma avaliação profissional.
          </p>
        </>
      )}

    </div>
  );
}
