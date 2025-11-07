# participantes
 Otavio Magno - 566149
 Guilherme de Medeiros - 561699
 Mikael de Albuquerque Santana - 566507
 Murilo Henrique Vieira Cruz - 563743
 Victor Pussy Ferreira - 561736

# ⚽ MainStreet - Plataforma de Futebol Feminino

![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-38bdf8)
![Vite](https://img.shields.io/badge/Vite-5.x-646cff)

Uma plataforma moderna e responsiva dedicada ao futebol feminino, com funcionalidades de dashboard, rede social e rankings de times e jogadoras.

---

## 📋 Sobre o Projeto

MainStreet é uma aplicação web desenvolvida para promover e organizar informações sobre o futebol feminino. O projeto foi construído seguindo as melhores práticas de desenvolvimento, utilizando tecnologias modernas e focando em:

- ✅ HTML Semântico (W3C)
- ✅ Responsividade completa (Mobile, Tablet, Desktop)
- ✅ Arquitetura limpa e escalável
- ✅ Testes unitários
- ✅ Tratamento de erros robusto
- ✅ Consumo de API simulado
- ✅ Design System completo

---

## 🚀 Tecnologias Utilizadas

### Frontend Core
- **React 18.3.1** - Biblioteca JavaScript para interfaces
- **TypeScript 5.x** - Superset tipado do JavaScript
- **Vite 5.x** - Build tool e dev server ultra-rápido

### Estilização
- **TailwindCSS 3.x** - Framework CSS utility-first
- **shadcn/ui** - Componentes React reutilizáveis
- **Radix UI** - Primitivos de UI acessíveis
- **Lucide React** - Biblioteca de ícones

### Gerenciamento de Estado
- **TanStack Query** - Data fetching e cache
- **React Router DOM** - Roteamento

### Testes
- **Vitest** - Framework de testes unitários
- **Testing Library** - Utilitários de teste React

---

## 🎯 Funcionalidades

### 1. Autenticação
- Login com email/senha
- Login social (Google, Apple)
- Validação de formulários
- Tratamento de erros

### 2. Dashboard
- Estatísticas em tempo real
- Ranking de times femininos
- Ranking de jogadoras
- Cards informativos interativos
- Navegação intuitiva

### 3. Rede Social
- Feed de postagens (estilo Instagram)
- Stories
- Criação de posts (texto/foto)
- Sistema de likes, comentários e compartilhamentos
- Grupos e comunidades
- Eventos esportivos
- Perfis verificados

### 4. Sistema de Design
- Tema claro e escuro
- Gradientes personalizados
- Animações suaves
- Componentes responsivos
- Tokens CSS (HSL)

---

## 📁 Estrutura do Projeto

```
mainstreet/
├── public/              # Arquivos estáticos
├── src/
│   ├── __tests__/      # Testes unitários
│   ├── components/     # Componentes reutilizáveis
│   │   ├── ui/        # Componentes shadcn/ui
│   │   └── ErrorBoundary.tsx
│   ├── data/          # Dados mock (JSON local)
│   ├── hooks/         # Custom hooks
│   ├── pages/         # Páginas da aplicação
│   ├── utils/         # Funções auxiliares
│   ├── App.tsx        # Componente principal
│   └── index.css      # Design system
├── API_DOCUMENTATION.md
├── DEPLOY_GUIDE.md
└── README.md
```

---

## 🔧 Como editar este código?

**Desenvolvimento Local**

Para trabalhar localmente, você precisa ter Node.js & npm instalados - [instale com nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## 📱 Responsividade

O projeto é totalmente responsivo com breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px  
- **Desktop**: > 1024px

## 🧪 Executar Testes

```bash
npm run test           # Executa testes
npm run test:ui        # Interface visual de testes
```

## 📊 Documentação Adicional

- [`API_DOCUMENTATION.md`](./API_DOCUMENTATION.md) - Endpoints e uso da API
- [`DEPLOY_GUIDE.md`](./DEPLOY_GUIDE.md) - Guia completo de deploy

## 🚀 Como fazer deploy?

Consulte o arquivo [`DEPLOY_GUIDE.md`](./DEPLOY_GUIDE.md) para instruções completas de deploy usando Vercel ou Netlify.

## 🌐 Domínio Customizado

É possível conectar um domínio personalizado ao seu projeto. Veja as instruções específicas para sua plataforma de deploy no [`DEPLOY_GUIDE.md`](./DEPLOY_GUIDE.md).
