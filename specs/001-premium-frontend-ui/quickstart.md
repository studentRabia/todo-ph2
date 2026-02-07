# Quickstart: Premium Frontend UI/UX

**Feature**: 001-premium-frontend-ui
**Date**: 2026-01-07

## Prerequisites

- Node.js 20+ (LTS recommended)
- npm 10+ or pnpm 8+
- Git

## Setup

### 1. Create Frontend Project

```bash
# From repository root
npx create-next-app@latest frontend --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*"

cd frontend
```

### 2. Install Dependencies

```bash
npm install class-variance-authority clsx tailwind-merge
npm install @radix-ui/react-dialog @radix-ui/react-slot
npm install react-hook-form @hookform/resolvers zod
npm install lucide-react

# Dev dependencies
npm install -D @types/node prettier prettier-plugin-tailwindcss
```

### 3. Configure Tailwind

Update `tailwind.config.ts`:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#EEF2FF",
          100: "#E0E7FF",
          500: "#6366F1",
          600: "#4F46E5",
          700: "#4338CA",
          800: "#3730A3",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.1)",
        "card-hover": "0 4px 6px rgba(0,0,0,0.1)",
      },
    },
  },
  plugins: [],
};

export default config;
```

### 4. Add Inter Font

Update `app/layout.tsx`:

```typescript
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 antialiased`}>
        {children}
      </body>
    </html>
  );
}
```

### 5. Create Utility Functions

Create `lib/utils.ts`:

```typescript
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

## Directory Structure

After setup, your structure should look like:

```
frontend/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   └── ui/           # Create this directory
├── lib/
│   └── utils.ts
├── tailwind.config.ts
├── next.config.js
└── package.json
```

## Development

```bash
# Start development server
npm run dev

# Open browser
open http://localhost:3000
```

## Testing Setup

```bash
# Install test dependencies
npm install -D jest @testing-library/react @testing-library/jest-dom jest-environment-jsdom
npm install -D @playwright/test

# Initialize Playwright
npx playwright install
```

Create `jest.config.js`:

```javascript
const nextJest = require("next/jest");

const createJestConfig = nextJest({
  dir: "./",
});

const customJestConfig = {
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  testEnvironment: "jest-environment-jsdom",
};

module.exports = createJestConfig(customJestConfig);
```

Create `jest.setup.js`:

```javascript
import "@testing-library/jest-dom";
```

## Verification

After setup, verify:

1. `npm run dev` starts without errors
2. Tailwind styles apply correctly
3. Inter font loads
4. Gray-50 background visible

## Next Steps

1. Create base UI components (`Button`, `Input`, `Card`)
2. Implement auth pages (login, register)
3. Build task dashboard
4. Add loading states and empty states
5. Implement responsive layouts

See `tasks.md` (after running `/sp.tasks`) for detailed implementation steps.
