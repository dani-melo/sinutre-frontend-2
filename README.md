# Nutridash

Dashboard de nutrição em React, convertido a partir do protótipo HTML original
em `../Nutridash`. Toda a estilização foi migrada para Tailwind CSS (com daisyUI
v5 como plugin) e a UI foi quebrada em componentes reutilizáveis.

## Stack

- Vite 6 + React 19 + TypeScript
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- daisyUI v5 (plugin do Tailwind)
- @phosphor-icons/react para os ícones
- ESLint 9 (flat config) + typescript-eslint

## Estrutura

```
src/
├── components/
│   ├── cards/      # AddMealCard, TotalMealsCard
│   ├── forms/      # FormField
│   ├── layout/     # Sidebar, SidebarBrand, SidebarItem, Header
│   ├── macros/     # MacroStat, MacroStatsBar
│   ├── meals/      # MealActionButton, MealFab, MealsList/Table…
│   └── modal/      # AddMealModal e suas sub-partes
├── constants/      # MEAL_CATEGORIES, NAV_ITEMS
├── data/           # mocks de usuário, macros e refeições
├── hooks/          # useMealModal
├── pages/          # DashboardPage
├── styles/         # tailwind + tema sinutre
├── types/          # tipos de domínio
├── App.tsx
└── main.tsx
```

## Scripts

```bash
npm install     # instala dependências
npm run dev     # servidor de desenvolvimento (vite)
npm run build   # build de produção (tsc -b + vite build)
npm run lint    # ESLint em todo o projeto
npm run preview # preview do build
```

## Tema

O tema customizado `sinutre` (paleta verde) está definido em
`src/styles/theme.css` usando a sintaxe `@plugin 'daisyui/theme'` do daisyUI v5.

## Minhas Contribuições

Durante o desenvolvimento do SiNutre, foram realizadas as seguintes contribuições:

_Implementação da validação dos dados no cadastro e na alteração de alimentos. (A validação é simples, o aviso aparece ao clicar no botão salvar)
_Implementação do cadastro e validação dos dados complementares do usuário logado, incluindo meta calórica, altura e peso.
_Criação da página de métricas para acompanhamento das informações nutricionais do usuário.
_Implementação do cálculo do IMC e indicação da respectiva faixa de classificação.
_Implementação da média calórica dos últimos sete dias e comparação com a meta calórica estabelecida pelo usuário.
_Implementação e integração da funcionalidade de logout, com remoção do token de autenticação e encerramento da sessão. (Não éfeita a limpeza do formulário)
_Ajustes no fluxo de autenticação e proteção de rotas, utilizando GitHub OAuth, JWT, AuthContext e ProtectedRoute.
_Alteração da identidade visual da aplicação, substituindo os principais tons de verde por tons de azul.
_Organização e versionamento das alterações utilizando Git e GitHub, com desenvolvimento nas branches coding-01, coding-02 e coding-03.
Preparação do projeto para deploy e execução em ambiente de produção.
