# ADR-2: Authentication and Authorization Architecture for The Evolution of Todo App

**Status**: Accepted
**Date**: 2026-02-05

## Context

We need to implement secure authentication and authorization for the todo application. Users must be able to sign up and sign in securely, with protected routes that prevent unauthorized access to the dashboard and task management features. The authentication system should integrate seamlessly with the Next.js App Router, use JWT tokens for stateless authentication, and provide a good user experience while maintaining security best practices.

## Decision

We will implement an authentication architecture using:

- **Authentication Provider**: Better Auth with JWT plugin
- **Token Management**: JWT tokens stored in localStorage with proper security considerations
- **Protected Routes**: Server-side session validation in Next.js App Router
- **Session Management**: Automatic token refresh and 401 handling
- **UI Components**: Dedicated login/signup forms with proper validation and feedback

Specifically:
- User authentication via email/password
- JWT tokens attached to API requests automatically
- Protected routes that redirect unauthenticated users to login
- Session persistence across browser sessions
- Graceful handling of token expiration

## Alternatives Considered

1. **Better Auth vs. NextAuth.js vs. Clerk vs. Auth0**:
   - Better Auth: Lightweight, good JWT support, simpler integration
   - NextAuth.js: More mature, supports multiple providers, extensive ecosystem
   - Clerk: Full-featured with UI components, pay-as-you-grow model
   - Auth0: Enterprise features, pricing model for consumer apps

2. **JWT vs. Session Cookies**:
   - JWT: Stateless, scalable, works well with APIs
   - Session Cookies: Server-managed, more secure against XSS, but less flexible

3. **Client-side vs. Server-side Session Validation**:
   - Client-side: Faster redirects, requires token validation on each page
   - Server-side: More secure, prevents access to protected data early

4. **LocalStorage vs. HttpOnly Cookies for Token Storage**:
   - LocalStorage: Easy access from JavaScript, enables client-side validation
   - HttpOnly Cookies: Protection against XSS attacks, but requires additional setup

## Consequences

### Positive
- Better Auth provides clean integration with Next.js and JWT support
- JWT tokens enable stateless authentication and scalability
- Server-side route protection prevents unauthorized access early in request cycle
- Client-side token management enables fast UI updates and responsive experience
- Consistent session handling across all protected features

### Negative
- JWT tokens stored in localStorage are vulnerable to XSS attacks
- Need to implement additional security measures (CSP, input sanitization)
- Token refresh logic adds complexity to API client
- Logout requires clearing tokens from multiple places

## References

- `specs/1-frontend-todo-ui/plan.md`
- `specs/1-frontend-todo-ui/research.md`
- `specs/1-frontend-todo-ui/contracts/task-api.yaml`
- `specs/1-frontend-todo-ui/data-model.md`