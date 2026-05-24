# Trello Workspace Web UI

A premium, interactive, real-time collaborative task management client application modeled after Trello. Built on top of React, Vite, Redux Toolkit, and Material UI, it features a fluid drag-and-drop board system, real-time board sync, markdown card editing, dynamic comments, and profile configurations.

---

## 🛠️ Technology Stack

- **Framework**: [React](https://react.dev/) (v18)
- **Build Tool**: [Vite](https://vitejs.dev/) - Super fast build tool and hot module replacement
- **Styling & UI Components**: [Material UI](https://mui.com/) (MUI v5)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) & [Redux Persist](https://github.com/rt2zz/redux-persist)
- **Drag & Drop**: [@dnd-kit/core](https://dnd-kit.com/) & [@dnd-kit/sortable](https://dnd-kit.com/packages/sortable) - Premium, accessible drag and drop system
- **Routing**: [React Router DOM](https://reactrouter.com/) (v6)
- **Form Validation**: [React Hook Form](https://react-hook-form.com/)
- **HTTP Client**: [Axios](https://axios-http.com/) - With central loading overlay interceptors
- **Real-Time Communications**: [Socket.io-client](https://socket.io/docs/v4/client-api/)
- **Markdown Editor**: [@uiw/react-md-editor](https://www.npmjs.com/package/@uiw/react-md-editor)
- **Feedback & Notifications**: [React Toastify](https://fkhadra.github.io/react-toastify/) & [Material-UI Confirm](https://github.com/jonatansalas/material-ui-confirm)

---

## 📂 Project Directory Structure

```text
Trello-web/
├── public/              # Static assets and icons
├── src/
│   ├── apis/            # HTTP requests grouping and centralized Axios instance
│   ├── assets/          # SVG icons, backgrounds, and static visuals
│   ├── components/      # Reusable UI elements (AppBar, Modals, Forms, Alerts)
│   ├── customHooks/     # Custom React utility hooks (e.g. useDebounceFn)
│   ├── pages/           # Page routes (Boards, Auth page, NotFound, Settings)
│   ├── redux/           # Global State Management (Store, Slices: user, activeBoard)
│   ├── socket/          # Socket client connections setup
│   ├── theme.js         # Material UI responsive CSS styles and color palettes config
│   ├── main.jsx         # Client mount entry point wrapping Providers
│   └── utils/           # Shared sorting algorithms, formatters, and validators
├── index.html           # Main SPA template HTML file
├── vite.config.js       # Vite configuration files and plugins aliases mapping
└── package.json         # Client build configurations and dependencies
```

---

## 🚀 Getting Started

### 📋 Prerequisites

Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (version 18 or higher)
- [Yarn](https://yarnpkg.com/) or npm (Yarn recommended)

### 🔧 Installation and Setup

1. **Clone the repository** and navigate to the web folder:
   ```bash
   cd Trello-web
   ```

2. **Install project dependencies**:
   ```bash
   yarn install
   ```
   *(or `npm install`)*

3. **Configure Environment Variables**:
   Copy or create a `.env` configuration file in the root of the `Trello-web` folder:
   ```env
   # API Backend Service Endpoint
   VITE_API_ROOT=http://localhost:8017
   ```

---

## 🏃 Run Scripts

Manage your client environment using the defined scripts:

| Command | Action | Description |
| :--- | :--- | :--- |
| `yarn dev` | **Start Dev Server** | Launches client interface on local environment with Vite rapid reloading. |
| `yarn build` | **Production Bundle** | Compiles optimal, code-split production distribution bundle under `dist/` directory. |
| `yarn preview` | **Preview Build** | Starts a local web server displaying the compiled production assets locally. |
| `yarn lint` | **Code Linting check** | Checks React & Javascript styles across files with zero-warning constraints. |

---

## ✨ Features Highlight

- **Fluid Drag-and-Drop Operations**: Real-time card positioning within columns, list sorting, and lists swap.
- **Dynamic Board Searching**: Quickly filter or navigate workspace boards using dynamic search autocompletion.
- **Centrally Audited UI States**: Redux hooks mapping out consistent card states, user info updates, and access authorization.
- **Real-Time Board Syncing**: Real-time collaborative updates (active board sync, comments notification) powered by Socket.io connectivity.
