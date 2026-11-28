
# SiNutre 2.0 — Frontend

Frontend do **SiNutre — Sistema de Ingestão de Macronutrientes**, desenvolvido como projeto acadêmico para acompanhamento alimentar e nutricional.

## Sobre o projeto

O SiNutre é uma aplicação web que permite aos usuários organizar suas refeições, cadastrar alimentos, acompanhar o consumo de calorias e macronutrientes, estabelecer metas nutricionais e consultar indicadores relacionados à alimentação.

A versão 2.0 apresenta novas funcionalidades, melhorias na experiência do usuário, integração com o banco de dados PostgreSQL por meio do backend e uma identidade visual baseada em tons de verde-esmeralda.

## Tecnologias utilizadas

- React 19
- TypeScript
- Vite 6
- Tailwind CSS 4
- DaisyUI 5
- React Router DOM
- Axios
- Phosphor Icons
- ESLint 9
- Git e GitHub
- Vercel (plataforma de deploy)

## Funcionalidades

### Autenticação

- Login utilizando uma conta do GitHub.
- Integração com GitHub OAuth e JWT.
- Gerenciamento da sessão do usuário.
- Proteção das rotas privadas.
- Encerramento da sessão por meio do logout.
- Redirecionamento de usuários não autenticados.

### Dashboard nutricional

- Acompanhamento do consumo calórico diário.
- Barra de progresso da meta calórica.
- Apresentação das calorias restantes ou excedentes.
- Indicação visual do progresso da meta diária.
- Gráfico de distribuição dos macronutrientes.
- Apresentação das quantidades de carboidratos, proteínas e gorduras.
- Indicadores da quantidade de refeições cadastradas.
- Acesso rápido ao cadastro de refeições.
- Listagem das refeições do dia.

### Gerenciamento de alimentos

- Cadastro de alimentos.
- Busca de alimentos cadastrados.
- Edição dos dados dos alimentos.
- Exclusão de alimentos.
- Validação dos valores nutricionais.
- Apresentação de mensagens de erro.
- Bloqueio da exclusão de alimentos vinculados às refeições.

### Gerenciamento de refeições

- Cadastro de refeições.
- Seleção dos alimentos consumidos.
- Registro das quantidades em gramas.
- Cálculo dos valores nutricionais.
- Edição de refeições cadastradas.
- Exclusão de refeições.
- Atualização dos indicadores nutricionais após alterações.

As refeições são organizadas nas seguintes categorias:

- Café da manhã.
- Lanche.
- Almoço.
- Jantar.

### Histórico de refeições

- Consulta das refeições cadastradas.
- Filtro por data inicial.
- Filtro por data final.
- Filtro por categoria.
- Combinação de filtros.
- Apresentação da quantidade de refeições encontradas.
- Apresentação do total de calorias do período filtrado.
- Edição e exclusão diretamente pelo histórico.

### Perfil do usuário

- Cadastro e atualização dos dados complementares.
- Registro de peso.
- Registro de altura.
- Definição e atualização da meta calórica diária.
- Validação das informações fornecidas.

### Métricas nutricionais

- Cálculo do Índice de Massa Corporal (IMC).
- Apresentação da classificação do IMC para adultos.
- Gráfico de consumo calórico dos últimos sete dias.
- Comparação do consumo com a meta calórica diária.
- Cálculo da média calórica diária do período.
- Identificação visual dos dias em que a meta foi ultrapassada.

### Configurações

- Personalização da aparência da aplicação.
- Seleção entre tema claro e tema escuro.
- Armazenamento da preferência de tema no navegador.
- Restauração automática do tema escolhido.
- Acesso à página de perfil.
- Informações sobre o método de autenticação.
- Informações sobre o sistema e sua versão.

## Estrutura do projeto

A aplicação foi organizada em componentes reutilizáveis, páginas, serviços, contextos, hooks e utilitários.

```text
src/
├── components/
│   ├── cards/
│   ├── forms/
│   ├── layout/
│   ├── macros/
│   ├── meals/
│   ├── metrics/
│   └── modal/
├── constants/
├── context/
├── hooks/
├── layouts/
├── lib/
├── pages/
├── routes/
├── services/
├── styles/
├── types/
├── utils/
├── App.tsx
└── main.tsx
```

### Organização das responsabilidades

| Diretório | Responsabilidade |
|---|---|
| components | Componentes reutilizáveis da interface |
| constants | Constantes e configurações da aplicação |
| context | Gerenciamento do contexto de autenticação |
| hooks | Reutilização de comportamentos e estados |
| layouts | Estrutura das páginas |
| lib | Configuração da comunicação com a API |
| pages | Páginas da aplicação |
| routes | Definição e proteção das rotas |
| services | Comunicação com os endpoints do backend |
| styles | Estilos globais e temas |
| types | Tipagem das entidades e estruturas de dados |
| utils | Funções auxiliares |

## Páginas e rotas

| Rota | Página | Acesso |
|---|---|---|
| /login | Login | Público |
| / | Dashboard | Privado |
| /profile | Perfil | Privado |
| /foods | Dieta e alimentos | Privado |
| /stats | Métricas | Privado |
| /meals | Histórico de refeições | Privado |
| /settings | Configurações | Privado |

As rotas privadas exigem que o usuário esteja autenticado.

## Identidade visual

A identidade visual do SiNutre 2.0 foi reformulada para utilizar tons de verde-esmeralda, associados à proposta de acompanhamento alimentar e nutricional.

A estilização utiliza Tailwind CSS e DaisyUI, permitindo a construção de componentes reutilizáveis e a centralização das configurações visuais.

### Paleta de cores

| Aplicação | Cor |
|---|---|
| Cor principal | #047857 |
| Cor secundária | #059669 |
| Destaques | #D1FAE5 |
| Fundo claro | #F0FDF4 |
| Texto principal | #1F2937 |
| Avisos e edição | #FBBF24 |
| Erros e exclusão | #DC2626 |

### Temas

Os temas personalizados estão definidos no arquivo:

`src/styles/theme.css`

A aplicação disponibiliza dois temas:

- `sinutre`: tema claro.
- `sinutre-dark`: tema escuro.

A preferência selecionada pelo usuário é armazenada no localStorage do navegador e restaurada automaticamente ao acessar novamente a aplicação.

### Responsividade

A interface utiliza recursos responsivos do Tailwind CSS para adaptar os componentes a diferentes tamanhos de tela, incluindo computadores, tablets e dispositivos móveis.

## Integração com o backend

O frontend realiza a comunicação com a API REST utilizando Axios.

A API é responsável pelo processamento das requisições, autenticação, regras de negócio e persistência dos dados no PostgreSQL hospedado no Supabase.

### Arquitetura da aplicação

```text
Usuário
   |
   v
Frontend (React + TypeScript)
   |
   v
API REST (Express + TypeScript)
   |
   v
Prisma ORM
   |
   v
PostgreSQL (Supabase)
```

Repositório do backend:

https://github.com/dani-melo/sinutre-backend-2

## Pré-requisitos

- Node.js e npm instalados.
- Git instalado.
- Backend do SiNutre configurado e em execução.
- Conta no GitHub para autenticação.

## Instalação

Clone o repositório:

```bash
git clone https://github.com/dani-melo/sinutre-frontend-2.git
```

Acesse o diretório:

```bash
cd sinutre-frontend-2
```

Instale as dependências:

```bash
npm install
```

## Configuração do ambiente

Crie o arquivo `.env` utilizando o `.env.example` como referência.

No Windows, utilizando PowerShell:

```powershell
Copy-Item .env.example .env
```

No Linux ou macOS:

```bash
cp .env.example .env
```

Configure a URL do backend:

```env
VITE_API_URL=http://localhost:3333
```

Em produção, essa variável deverá apontar para o endereço do backend publicado no Railway.

Não devem ser armazenadas credenciais sigilosas nas variáveis de ambiente do frontend.

## Executando o projeto

### Ambiente de desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível, por padrão, em:

http://localhost:5173

### Compilação para produção

```bash
npm run build
```

Os arquivos compilados serão disponibilizados no diretório `dist`.

### Visualização da versão compilada

```bash
npm run preview
```

### Verificação do código

```bash
npm run lint
```

## Deploy

A infraestrutura prevista para publicação do SiNutre 2.0 é composta por:

| Componente | Plataforma |
|---|---|
| Frontend | Vercel |
| Backend | Railway |
| Banco de dados | Supabase |

Para publicação do frontend na Vercel, devem ser utilizadas as seguintes configurações:

| Configuração | Valor |
|---|---|
| Framework | Vite |
| Comando de instalação | npm install |
| Comando de build | npm run build |
| Diretório de saída | dist |
| Variável de ambiente | VITE_API_URL |

O endereço do frontend em produção também deverá ser configurado no backend para permitir a comunicação entre as aplicações e o redirecionamento após a autenticação.

As rotas da aplicação devem ser configuradas na hospedagem para permitir o acesso direto e a atualização das páginas.

## Minhas contribuições

### Primeira etapa de desenvolvimento

Durante a primeira etapa do desenvolvimento do SiNutre, foram realizadas as seguintes contribuições:

- Implementação da validação dos dados no cadastro e na alteração de alimentos.
- Implementação do cadastro e da validação dos dados complementares do usuário autenticado.
- Implementação do registro de peso, altura e meta calórica.
- Criação da página de métricas nutricionais.
- Implementação do cálculo do IMC e de sua classificação.
- Implementação da média calórica dos últimos sete dias.
- Implementação da funcionalidade de logout.
- Ajustes no fluxo de autenticação e proteção das rotas.
- Alteração inicial da identidade visual da aplicação para tons de azul.
- Organização e versionamento das alterações nas branches coding-01, coding-02 e coding-03.
- Preparação do projeto para publicação.

### Segunda etapa de desenvolvimento — SiNutre 2.0

Na segunda etapa, foram realizadas as seguintes contribuições:

- Migração do banco de dados SQLite para PostgreSQL no Supabase.
- Melhorias na configuração e segurança das variáveis de ambiente.
- Correção da busca de alimentos.
- Implementação da edição e exclusão de refeições.
- Implementação do bloqueio da exclusão de alimentos vinculados.
- Implementação de mensagens de erro na exclusão de alimentos.
- Melhoria da formatação dos valores nutricionais.
- Implementação da barra de progresso calórico.
- Implementação do gráfico de distribuição dos macronutrientes.
- Implementação do histórico de refeições com filtros.
- Melhoria do cálculo e da apresentação do IMC.
- Implementação do gráfico de consumo calórico semanal.
- Aprimoramento do gerenciamento da autenticação.
- Remoção de arquivos duplicados relacionados à autenticação.
- Reorganização do dashboard para eliminar informações redundantes.
- Correção do texto de saudação ao usuário.
- Reformulação da identidade visual para tons de verde-esmeralda.
- Implementação da página Configurações.
- Implementação dos temas claro e escuro.
- Persistência da preferência de tema no navegador.
- Realização de testes funcionais manuais.
- Atualização da documentação do projeto.
- Organização e versionamento das alterações na branch coding-04.

## Evolução do sistema

| Funcionalidade | Versão anterior | Versão 2.0 |
|---|---|---|
| Autenticação | Implementada | Aprimorada |
| Gerenciamento de alimentos | Implementado | Aprimorado |
| Cadastro de refeições | Sim | Sim |
| Edição de refeições | Não | Sim |
| Exclusão de refeições | Não | Sim |
| Histórico com filtros | Não | Sim |
| Progresso calórico visual | Não | Sim |
| Gráfico de macronutrientes | Não | Sim |
| Cálculo do IMC | Sim | Aprimorado |
| Média calórica semanal | Sim | Aprimorada |
| Gráfico calórico semanal | Não | Sim |
| Página Configurações | Não | Sim |
| Tema claro e escuro | Não | Sim |
| Identidade visual | Azul | Verde-esmeralda |
| Banco de dados | SQLite | PostgreSQL |

## Testes e validações

Foram realizados testes funcionais manuais em ambiente local.

| Funcionalidade testada | Resultado |
|---|---|
| Autenticação e proteção das rotas | Aprovado |
| Cadastro e gerenciamento de alimentos | Aprovado |
| Cadastro, edição e exclusão de refeições | Aprovado |
| Cálculos nutricionais | Aprovado |
| Meta calórica diária | Aprovado |
| Histórico de refeições e filtros | Aprovado |
| Cálculo do IMC | Aprovado |
| Consumo calórico semanal | Aprovado |
| Integridade dos alimentos vinculados | Aprovado |
| Página Configurações | Aprovado |
| Alternância entre temas | Aprovado |
| Persistência do tema escolhido | Aprovado |

Os testes em ambiente de produção serão realizados após a publicação da versão 2.0.

## Limitações conhecidas

- A preferência de tema é armazenada localmente no navegador, não sendo sincronizada entre dispositivos.
- A alteração dos valores nutricionais de um alimento pode afetar os totais apresentados em refeições anteriores.
- O projeto ainda não possui uma suíte de testes automatizados.
- Os dados antigos do SQLite não foram importados para o PostgreSQL.

## Melhorias futuras

- Implementação do acompanhamento nutricional mensal.
- Ampliação dos gráficos e relatórios nutricionais.
- Preservação dos valores nutricionais históricos.
- Implementação de testes automatizados.
- Sincronização das preferências do usuário entre dispositivos.

## Finalidade acadêmica

O SiNutre foi desenvolvido como projeto acadêmico, aplicando conhecimentos relacionados ao desenvolvimento frontend, componentização, integração com APIs REST, autenticação, gerenciamento de estado, responsividade e experiência do usuário.

A aplicação possui finalidade educativa e de acompanhamento alimentar, não substituindo a orientação de profissionais de saúde.

---

**SiNutre 2.0 — Sistema de Ingestão de Macronutrientes**

Saúde, organização e tecnologia.
