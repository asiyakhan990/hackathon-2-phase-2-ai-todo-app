# Frontend Todo Application Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-02-05

## Active Technologies

- Next.js 16+ (App Router)
- TypeScript
- Tailwind CSS
- Better Auth (JWT plugin)
- React Server Components
- Node.js 18+

## Project Structure

```text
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
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── TaskCard.tsx
│   │   │   └── Toast.tsx
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   └── SignupForm.tsx
│   │   └── layout/
│   │       ├── Header.tsx
│   │       └── GlassCard.tsx
│   ├── lib/
│   │   ├── api.ts
│   │   ├── types.ts
│   │   └── utils.ts
│   └── hooks/
│       └── useAuth.ts
├── public/
├── package.json
├── tailwind.config.ts
└── next.config.mjs
```

## Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run linter

## Code Style

- All styling via Tailwind utility classes only (no custom CSS)
- Server components by default; client components only for interactive elements
- Use TypeScript with strict typing
- Consistent 8px grid system for harmonious spacing
- 32px+ whitespace rhythm for breathing space
- Glassmorphic design with backdrop-blur effects
- Use system-ui font stack with Inter fallback

## Recent Changes

- Created stunning frontend with glassmorphic design and premium aesthetics
- Implemented authentication flow with Better Auth and JWT tokens
- Built responsive task management with CRUD operations
- Added smooth animations and micro-interactions for delightful UX

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->