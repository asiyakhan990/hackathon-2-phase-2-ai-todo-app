# Quickstart Guide: Frontend for The Evolution of Todo - Phase II

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Basic knowledge of Next.js, TypeScript, and Tailwind CSS
- Better Auth account configuration (optional, for auth functionality)

## Getting Started

### 1. Initialize Next.js Project

```bash
npx create-next-app@latest frontend --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd frontend
```

### 2. Install Required Dependencies

```bash
npm install @types/node @types/react @types/react-dom
npm install better-auth
npm install @better-auth/react
```

### 3. Configure Tailwind CSS

The `create-next-app` command already configured Tailwind. Update `tailwind.config.ts`:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
      spacing: {
        '32': '32px',
        '48': '48px',
        '64': '64px',
      }
    },
  },
  plugins: [],
};
export default config;
```

### 4. Set Up Better Auth

Create `src/lib/auth.ts`:

```typescript
import { initClient } from "better-auth/client";
import { jwt } from "better-auth/plugins";

export const auth = initClient("http://localhost:8000", {
  plugins: [jwt()]
});
```

### 5. Create API Client

Create `src/lib/api.ts`:

```typescript
import { auth } from './auth';

class ApiClient {
  private baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

  async request(endpoint: string, options: RequestInit = {}) {
    const token = localStorage.getItem('better-auth-token');

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

    if (response.status === 401) {
      // Handle unauthorized access
      window.location.href = '/login';
      return null;
    }

    return response.json();
  }

  async getTasks() {
    return this.request('/tasks');
  }

  async createTask(taskData: { title: string; description?: string }) {
    return this.request('/tasks', {
      method: 'POST',
      body: JSON.stringify(taskData),
    });
  }

  async updateTask(id: string, taskData: Partial<{ title: string; description?: string; completed: boolean }>) {
    return this.request(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(taskData),
    });
  }

  async deleteTask(id: string) {
    return this.request(`/tasks/${id}`, {
      method: 'DELETE',
    });
  }

  async toggleComplete(id: string, completed: boolean) {
    return this.request(`/tasks/${id}/complete`, {
      method: 'PATCH',
      body: JSON.stringify({ completed }),
    });
  }
}

export const apiClient = new ApiClient();
```

### 6. Create Component Types

Create `src/lib/types.ts`:

```typescript
export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  message?: string;
}
```

### 7. Create Core UI Components

#### Glass Card Component (`src/components/ui/GlassCard.tsx`):

```tsx
import React from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-6 shadow-lg ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
```

#### Button Component (`src/components/ui/Button.tsx`):

```tsx
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  children,
  className = '',
  ...props
}) => {
  const baseClasses = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500",
    secondary: "bg-slate-200 text-slate-800 hover:bg-slate-300 focus:ring-slate-500",
    success: "bg-emerald-500 text-white hover:bg-emerald-600 focus:ring-emerald-500",
    destructive: "bg-rose-500 text-white hover:bg-rose-600 focus:ring-rose-500",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center">
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Loading...
        </span>
      ) : children}
    </button>
  );
};
```

### 8. Create Root Layout

Update `src/app/layout.tsx`:

```tsx
import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Todo App - Phase II',
  description: 'Beautiful, professional todo application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
          {children}
        </div>
      </body>
    </html>
  );
}
```

### 9. Create Main Page

Create `src/app/page.tsx`:

```tsx
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
      <div className="text-center max-w-md">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">Welcome to Todo App</h1>
        <p className="text-slate-600 mb-8">A beautifully designed todo application for your productivity needs.</p>

        <div className="space-y-4">
          <Link href="/login">
            <button className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-indigo-700 transition-colors">
              Sign In
            </button>
          </Link>

          <Link href="/signup">
            <button className="w-full bg-white text-indigo-600 py-3 px-6 rounded-lg font-medium border border-indigo-200 hover:bg-indigo-50 transition-colors">
              Create Account
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
```

### 10. Run the Development Server

```bash
npm run dev
```

The app will be available at http://localhost:3000

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run linter

## Folder Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   └── signup/
│   │   │       └── page.tsx
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── GlassCard.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── Toast.tsx
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   └── SignupForm.tsx
│   │   └── layout/
│   │       ├── Header.tsx
│   │       └── GlassCard.tsx
│   ├── lib/
│   │   ├── api.ts
│   │   ├── auth.ts
│   │   ├── types.ts
│   │   └── utils.ts
│   └── hooks/
│       └── useAuth.ts
├── public/
├── package.json
├── tailwind.config.ts
└── next.config.mjs
```

## Key Features Implementation

### Authentication Flow
- Login and signup pages with form validation
- Protected routes for dashboard access
- Session management with Better Auth
- Redirect on unauthenticated access

### Task Management
- Add, view, update, delete tasks
- Mark tasks as complete with visual feedback
- Loading states and skeleton screens
- Error handling and user feedback

### UI/UX Elements
- Glassmorphic cards with backdrop blur
- Consistent spacing rhythm (32px+)
- Smooth animations and transitions
- Responsive design for all devices
- Accessible form elements and controls

This quickstart guide provides the foundation for implementing the beautiful, professional-grade todo application as specified in the feature requirements.