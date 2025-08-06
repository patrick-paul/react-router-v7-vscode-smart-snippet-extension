# React Router v7 Smart Snippets

A powerful VS Code extension that provides intelligent code snippets for React Router v7 development with automatic TypeScript import management and smart filename-based component generation.

## 🚀 What Makes This Extension Smart?

Unlike traditional snippets, this extension includes **intelligent automation**:

- **🧠 Smart Import Detection**: Automatically adds required Route type imports
- **📁 Filename-Based Generation**: Component names generated from your filename in PascalCase
- **⚡ One-Step Setup**: Type a prefix, get a complete component with proper imports
- **🎯 TypeScript First**: Full type safety with Route.ComponentProps, Route.LoaderArgs, etc.

## ✨ How It Works

1. **Type a snippet prefix** (like `rrcl` for component with loader)
2. **Extension detects** what imports are needed based on the snippet
3. **Automatically adds** the Route type import: `import type { Route } from "./+types/filename";`
4. **Generates component name** from your filename (e.g., `user-profile.tsx` → `UserProfile`)
5. **Creates complete component** with proper TypeScript typing

## 📝 Available Snippets

### 🔧 Basic Components

| Prefix | What You Get | Auto Imports |
|--------|--------------|--------------|
| `rrc` | Basic React component | None |
| `rrtc` | Component with Route.ComponentProps typing | ✅ Route types |

### 🔄 Data Loading Components

| Prefix | What You Get | Auto Imports |
|--------|--------------|--------------|
| `rrcl` | Component + loader function | ✅ Route types |
| `rrca` | Component + action function | ✅ Route types |
| `rrcla` | Component + loader + action | ✅ Route types |

### 📄 Page Components (with meta)

| Prefix | What You Get | Auto Imports |
|--------|--------------|--------------|
| `rrp` | Page component with meta function | ✅ Route types |
| `rrpl` | Page + meta + loader | ✅ Route types |
| `rrpa` | Page + meta + action | ✅ Route types |
| `rrpla` | Full page: meta + loader + action | ✅ Route types |

### 🛠️ Standalone Functions

| Prefix | What You Get | Auto Imports |
|--------|--------------|--------------|
| `rrl` | Loader function only | ✅ Route types |
| `rra` | Action function only | ✅ Route types |
| `rrla` | Loader + action functions | ✅ Route types |
| `rrmeta` | Meta function only | ✅ Route types |

### 🚨 Error Handling

| Prefix | What You Get | Auto Imports |
|--------|--------------|--------------|
| `rreb` | Error boundary component | ✅ Route types + isRouteErrorResponse |

## 💡 Smart Features Explained

### 🔄 Automatic Import Management
When you use snippets that need Route types, the extension:
- Scans your file for existing imports
- Adds `import type { Route } from "./+types/filename";` if missing
- Places imports in the correct location at the top of your file
- Handles additional imports (like `isRouteErrorResponse` for error boundaries)

### 🏷️ Intelligent Component Naming
Your filename automatically becomes your component name:
```typescript
// File: user-profile.tsx
const UserProfile = ({ loaderData }: Route.ComponentProps) => {
  // Component generated with correct name!
};
```

**Naming Examples:**
- `dashboard.tsx` → `Dashboard`
- `user-settings.tsx` → `UserSettings` 
- `product-details.tsx` → `ProductDetails`

### ⚡ Performance Optimized
- Document content caching to avoid repeated file reads
- Pre-compiled snippet definitions for fast lookup
- Efficient import detection using cached content
- Memory management with periodic cache cleanup

## 🎯 Real-World Examples

### Quick Component with Loader (`rrcl`)

**Before** (in file `products.tsx`):
```typescript
// Empty file
```

**Type `rrcl` + Tab**:
```typescript
import type { Route } from "./+types/products";

export const loader = async ({ request, params }: Route.LoaderArgs) => {
  
  return {};
};

const Products = ({ loaderData }: Route.ComponentProps) => {
  return (
    <div>
      
    </div>
  );
};

export default Products;
```

### Full Page Setup (`rrpla`)

**Type `rrpla` + Tab in `user-dashboard.tsx`**:
```typescript
import type { Route } from "./+types/user-dashboard";

export const meta = ({}: Route.MetaArgs) => [
  { title: "Page Title" },
  { name: "description", content: "Page description" },
];

export const loader = async ({ request, params }: Route.LoaderArgs) => {
  
  return {};
};

export const action = async ({ request, params }: Route.ActionArgs) => {
  const formData = await request.formData();
  
  return { success: true };
};

const UserDashboard = ({ loaderData, actionData }: Route.ComponentProps) => {
  return (
    <div>
      
    </div>
  );
};

export default UserDashboard;
```

### Error Boundary (`rreb`)

**Type `rreb` + Tab**:
```typescript
import type { Route } from "./+types/filename";
import { isRouteErrorResponse } from "react-router";

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
```

## 📁 Expected Project Structure

Works seamlessly with React Router v7's file-based routing:

```
app/
├── routes/
│   ├── _index.tsx              # Use: rrc, rrp, etc.
│   ├── about.tsx               # Use: rrpl for page + loader
│   ├── products._index.tsx     # Use: rrpla for full setup
│   ├── products.$id.tsx        # Use: rrcl for dynamic routes
│   └── +types/                 # Auto-generated by RR7
│       ├── _index.ts
│       ├── about.ts
│       ├── products._index.ts
│       └── products.$id.ts
├── components/
│   └── ui/
│       └── header.tsx          # Use: rrc for basic components
└── app.tsx
```

## 🛠️ Installation

### From VS Code Marketplace
1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X)
3. Search for "React Router v7 Snippets"
4. Click Install

### From VSIX Package
1. Download the `.vsix` file from [releases](https://github.com/patrick-paul/react-router-v7-vscode-smart-snippet-extension/releases)
2. Open VS Code
3. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
4. Type "Extensions: Install from VSIX"
5. Select the downloaded `.vsix` file

## 🎯 Language Support

Works with all React/TypeScript file types:
- TypeScript React (`.tsx`) ✅ **Recommended**
- TypeScript (`.ts`) ✅
- JavaScript React (`.jsx`) ✅
- JavaScript (`.js`) ✅

## ⚙️ Requirements

- **VS Code**: 1.102.0 or higher
- **React Router**: v7 project structure
- **TypeScript**: Recommended for full type safety

## 🚀 Development Workflow

1. **Create route file**: `app/routes/users.tsx`
2. **Type snippet prefix**: `rrpla`
3. **Press Tab**: Complete component generated with imports
4. **Start coding**: Full TypeScript support ready!

## 🔧 Extension Development

### Building from Source
```bash
# Clone repository
git clone https://github.com/patrick-paul/react-router-v7-vscode-smart-snippet-extension.git
cd react-router-v7-smart-snippet-extension

# Install dependencies
npm install

# Build extension
npm run package

# Install the generated .vsix file
```

### Project Structure
```
├── src/
│   └── extension.ts        # Main extension logic
├── package.json           # Extension manifest
├── esbuild.js            # Build configuration
├── tsconfig.json         # TypeScript config
└── assets/
    └── rr7-logo.png      # Extension icon
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Report Issues**: Found a bug? [Open an issue](https://github.com/patrick-paul/react-router-v7-vscode-smart-snippet-extension/issues)
2. **Suggest Features**: Have an idea? We'd love to hear it!
3. **Submit PRs**: Code improvements and new snippets are always appreciated

### Development Setup
```bash
git clone <your-fork>
cd react-router-v7-smart-snippet-extension
npm install
code .
# Press F5 to launch Extension Development Host
```

## 📄 License

MIT License - see [LICENSE](./LICENSE) for details.

## 🔗 Links

- 🏠 [GitHub Repository](https://github.com/patrick-paul/react-router-v7-vscode-smart-snippet-extension)
- 📚 [React Router v7 Docs](https://reactrouter.com)
- 🐛 [Report Issues](https://github.com/patrick-paul/react-router-v7-vscode-smart-snippet-extension/issues)
- 💡 [Feature Requests](https://github.com/patrick-paul/react-router-v7-vscode-smart-snippet-extension/discussions)

---

**⚡ Supercharge your React Router v7 development!**

*Made with ❤️ for the React Router community*