# ADR-1: Frontend Technology Stack for The Evolution of Todo App

**Status**: Accepted
**Date**: 2026-02-05

## Context

We need to implement a stunning, professional-grade Next.js frontend application that follows the design vision of "minimal luxury" with glassmorphic cards, proper spacing rhythm (32px+), smooth animations, and premium aesthetics. The frontend will include authentication flows (sign up/in), protected dashboard with task CRUD operations, and seamless integration with Better Auth and JWT for secure API access. The architecture must support a high-quality user experience suitable for hackathon judging while meeting performance and security requirements.

## Decision

We will use an integrated frontend technology stack consisting of:

- **Framework**: Next.js 16+ with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS with custom extensions
- **Authentication**: Better Auth with JWT plugin
- **Component Architecture**: Atomic/molecular design pattern
- **Visual Design**: Glassmorphic cards with backdrop blur effects, 32px+ spacing rhythm, smooth animations

## Alternatives Considered

1. **Next.js vs. Remix vs. vanilla React**:
   - Next.js: Provides SSR/SSG, file-based routing, and built-in optimizations
   - Remix: Strong focus on web fundamentals and user experience
   - Vanilla React: Maximum flexibility but requires more boilerplate

2. **Tailwind CSS vs. Styled Components vs. CSS Modules**:
   - Tailwind: Utility-first approach, rapid prototyping, extensive customization
   - Styled Components: Component-scoped styles, dynamic styling
   - CSS Modules: Local scoping with traditional CSS syntax

3. **Better Auth vs. NextAuth.js vs. Clerk**:
   - Better Auth: Lightweight, JWT plugin, simpler setup
   - NextAuth.js: More mature, extensive provider ecosystem
   - Clerk: Full-featured authentication platform with UI

4. **Glassmorphism vs. Flat Design vs. Material Design**:
   - Glassmorphism: Premium, modern aesthetic with depth
   - Flat Design: Clean, minimalist, widely supported
   - Material Design: Consistent, well-documented patterns

## Consequences

### Positive
- Next.js App Router provides excellent developer experience and performance optimizations
- Tailwind enables rapid UI development while maintaining consistency
- Better Auth simplifies authentication while providing JWT support
- Glassmorphic design creates a premium, distinctive user experience
- Atomic/molecular component architecture promotes reusability and maintainability
- TypeScript provides compile-time error checking and better IDE support

### Negative
- Glassmorphic effects may have performance implications on lower-end devices
- Tailwind's utility-first approach can lead to verbose class lists
- Next.js App Router has a steeper learning curve than Pages Router
- Heavy focus on visual aesthetics may impact development time for functionality

## References

- `specs/1-frontend-todo-ui/plan.md`
- `specs/1-frontend-todo-ui/research.md`
- `specs/1-frontend-todo-ui/data-model.md`
- `specs/1-frontend-todo-ui/contracts/task-api.yaml`