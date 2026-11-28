
import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  getTheme,
  setTheme,
  type Theme,
} from '@/utils/theme';

export function SettingsPage() {
  const [currentTheme, setCurrentTheme] =
    useState<Theme>(getTheme);

  function handleThemeChange(theme: Theme) {
    setTheme(theme);
    setCurrentTheme(theme);
  }

  return (
    <div className="flex flex-col gap-6 w-full">

      <header>
        <h1 className="text-2xl font-bold">
          Configurações
        </h1>

        <p className="text-base-content/60 mt-1">
          Gerencie suas preferências no SiNutre.
        </p>
      </header>

      {/* Aparência */}

      <section className="card bg-base-100 shadow-sm">
        <div className="card-body">

          <h2 className="card-title">
            Aparência
          </h2>

          <p className="text-base-content/60">
            Selecione o tema de sua preferência.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">

            {/* Tema claro */}

            <button
              type="button"
              aria-pressed={currentTheme === 'sinutre'}
              onClick={() => handleThemeChange('sinutre')}
              className={`border-2 rounded-lg p-4 text-left transition-colors ${
                currentTheme === 'sinutre'
                  ? 'border-primary'
                  : 'border-base-300 hover:border-primary/50'
              }`}
            >
              <div
                data-theme="sinutre"
                className="bg-base-200 rounded-lg p-3 flex gap-2 h-28"
              >
                <div className="w-1/4 bg-base-100 rounded-md" />

                <div className="flex-1 flex flex-col gap-2">
                  <div className="h-3 bg-primary rounded" />
                  <div className="flex-1 bg-base-100 rounded" />
                  <div className="flex-1 bg-base-100 rounded" />
                </div>
              </div>

              <div className="flex justify-between items-center mt-3">
                <span className="font-semibold">
                  Tema claro
                </span>

                {currentTheme === 'sinutre' && (
                  <span className="badge badge-primary">
                    Ativo
                  </span>
                )}
              </div>
            </button>

            {/* Tema escuro */}

            <button
              type="button"
              aria-pressed={currentTheme === 'sinutre-dark'}
              onClick={() => handleThemeChange('sinutre-dark')}
              className={`border-2 rounded-lg p-4 text-left transition-colors ${
                currentTheme === 'sinutre-dark'
                  ? 'border-primary'
                  : 'border-base-300 hover:border-primary/50'
              }`}
            >
              <div
                data-theme="sinutre-dark"
                className="bg-base-200 rounded-lg p-3 flex gap-2 h-28"
              >
                <div className="w-1/4 bg-base-100 rounded-md" />

                <div className="flex-1 flex flex-col gap-2">
                  <div className="h-3 bg-primary rounded" />
                  <div className="flex-1 bg-base-100 rounded" />
                  <div className="flex-1 bg-base-100 rounded" />
                </div>
              </div>

              <div className="flex justify-between items-center mt-3">
                <span className="font-semibold">
                  Tema escuro
                </span>

                {currentTheme === 'sinutre-dark' && (
                  <span className="badge badge-primary">
                    Ativo
                  </span>
                )}
              </div>
            </button>

          </div>

          <p className="text-sm text-base-content/60 mt-3">
            Sua preferência será salva automaticamente neste navegador.
          </p>

        </div>
      </section>

      {/* Conta e perfil */}

      <section className="card bg-base-100 shadow-sm">
        <div className="card-body">

          <h2 className="card-title">
            Conta e perfil
          </h2>

          <p className="text-base-content/60">
            Gerencie seus dados pessoais e suas metas nutricionais.
          </p>

          <div className="card-actions mt-3">
            <Link
              to="/profile"
              className="btn btn-outline btn-primary"
            >
              Acessar meu perfil
            </Link>
          </div>

        </div>
      </section>

      {/* Segurança */}

      <section className="card bg-base-100 shadow-sm">
        <div className="card-body">

          <h2 className="card-title">
            Segurança e autenticação
          </h2>

          <p className="text-base-content/60">
            Método de autenticação utilizado
          </p>

          <div className="flex items-center gap-3 mt-2">
            <span className="font-semibold">
              GitHub
            </span>

            <span className="badge badge-success">
              Conectado
            </span>
          </div>

        </div>
      </section>

      {/* Sobre o sistema */}

      <section className="card bg-base-100 shadow-sm">
        <div className="card-body">

          <h2 className="card-title">
            Sobre o sistema
          </h2>

          <h3 className="text-xl font-bold text-primary">
            SiNutre 2.0
          </h3>

          <p className="text-base-content/70">
            Sistema de acompanhamento alimentar e nutricional,
            desenvolvido para auxiliar na organização das
            refeições e no monitoramento das metas nutricionais.
          </p>

          <div className="divider my-1" />

          <p className="text-sm text-base-content/60">
            Versão 2.0.0
          </p>

          <p className="text-sm text-base-content/60">
            Projeto acadêmico
          </p>

        </div>
      </section>

    </div>
  );
}
