import { useEffect, useState } from 'react';
import { SimpleHeader } from '@/components/layout/SimpleHeader';
import {
  getProfile,
  updateProfile,
} from '@/services/profileService';

export function ProfilePage() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [targetDietDaily, setTargetDietDaily] =
    useState('');

  const [levelActivity, setLevelActivity] =
    useState('');

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [loading, setLoading] =
    useState(false);


  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await getProfile();

        if (data.weightLog) {
          setHeight(
            String(data.weightLog.height),
          );

          setWeight(
            String(data.weightLog.weight),
          );
        }

        if (data.healthData) {
          setTargetDietDaily(
            String(
              data.healthData.targetDietDaily,
            ),
          );

          setLevelActivity(
            data.healthData.levelActivity,
          );
        }

      } catch {
        setError(
          'Erro ao carregar dados do perfil.',
        );
      }
    }

    loadProfile();

  }, []);


  async function handleSave() {
    try {
      setLoading(true);
      setMessage('');
      setError('');

      await updateProfile({
        height: Number(height),
        weight: Number(weight),
        targetDietDaily:
          Number(targetDietDaily),
        levelActivity,
      });

      setMessage(
        'Dados atualizados com sucesso!',
      );

    } catch (err: any) {

      setError(
        err.response?.data?.message ??
        'Erro ao atualizar dados.',
      );

    } finally {
      setLoading(false);
    }
  }


  return (
    <div className="w-full max-w-[1200px] mx-auto">

      <SimpleHeader
        title="Perfil"
        subtitle="Dados complementares do usuário"
      />


      <div className="card bg-base-100 shadow mt-6">

        <div className="card-body">

          <h2 className="card-title">
            Informações corporais
          </h2>


          <input
            className="input input-bordered w-full"
            type="number"
            placeholder="Altura (metros)"
            value={height}
            onChange={(e) =>
              setHeight(e.target.value)
            }
          />


          <input
            className="input input-bordered w-full"
            type="number"
            placeholder="Peso (kg)"
            value={weight}
            onChange={(e) =>
              setWeight(e.target.value)
            }
          />


          <h2 className="card-title mt-4">
            Objetivo nutricional
          </h2>


          <input
            className="input input-bordered w-full"
            type="number"
            placeholder="Meta calórica diária"
            value={targetDietDaily}
            onChange={(e) =>
              setTargetDietDaily(
                e.target.value,
              )
            }
          />


          <select
            className="select select-bordered w-full"
            value={levelActivity}
            onChange={(e) =>
              setLevelActivity(
                e.target.value,
              )
            }
          >

            <option value="">
              Selecione atividade
            </option>

            <option value="SEDENTARIO">
              Sedentário
            </option>

            <option value="LEVEMENTE_ATIVO">
              Levemente ativo
            </option>

            <option value="MODERADAMENTE_ATIVO">
              Moderadamente ativo
            </option>

            <option value="MUITO_ATIVO">
              Muito ativo
            </option>

            <option value="EXTREMAMENTE_ATIVO">
              Extremamente ativo
            </option>

          </select>


          <div className="card-actions justify-end mt-4">

            <button
              className="btn btn-primary"
              disabled={loading}
              onClick={handleSave}
            >
              {
                loading
                ? 'Salvando...'
                : 'Salvar'
              }
            </button>

          </div>


          {message && (
            <div className="alert alert-success mt-4">
              {message}
            </div>
          )}


          {error && (
            <div className="alert alert-error mt-4">
              {error}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}