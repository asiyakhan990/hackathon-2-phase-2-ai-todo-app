<!--
Sync Impact Report:
- Version change: None → v2.0
- Modified principles: Created new constitution from scratch
- Added sections: All sections as required by user specifications
- Removed sections: None (new file)
- Templates requiring updates: ✅ All aligned
- Follow-up TODOs: None
-->

# Full-Stack Web Application for The Evolution of Todo - Phase II Constitution

## Core Principles

### I. Spec-First Development
All implementation must follow a well-defined specification; Features must be fully specified before implementation begins; Specifications must include acceptance criteria, error cases, and expected behaviors.
<!-- Rationale: Ensures predictable outcomes, enables agentic development, reduces rework -->

### II. Security by Design
Security measures must be implemented from the ground up; Authentication and user isolation are mandatory for all multi-user operations; All security controls must be verified through automated testing.
<!-- Rationale: Protects user data and prevents cross-user data access -->

### III. Agentic Development (NON-NEGOTIABLE)
All code changes must be made through Claude Code agents and Spec-Kit Plus skills; Manual coding is strictly prohibited; All implementation follows the Red-Green-Refactor cycle with agent oversight.
<!-- Rationale: Ensures reproducible development process, maintains audit trail, demonstrates advanced agentic capabilities -->

### IV. Type Safety and Modularity
All code must be strongly typed (TypeScript/SQLModel); Components must be modular and independently testable; Clear interfaces required between frontend, backend, and database layers.
<!-- Rationale: Prevents runtime errors, enables maintainability, supports team development -->

### V. API Contract First
All API endpoints must be defined before implementation; RESTful design patterns required; Proper HTTP status codes and error handling mandatory.
<!-- Rationale: Ensures consistent interfaces, enables frontend-backend parallel development -->

### VI. Layered Monorepo Structure
Frontend and backend must be separated in distinct folders; Shared configuration and documentation must be centralized; Dependency management must be isolated by layer.
<!-- Rationale: Maintains separation of concerns while enabling shared resources -->

## Authentication & Security Requirements

- JWT-based authentication using Better Auth with shared BETTER_AUTH_SECRET
- FastAPI backend must validate JWT tokens and extract user_id
- All database operations must enforce user isolation
- Passwords and secrets must never be hardcoded
- All user data must be properly isolated between accounts

## Technology Stack and Architecture Standards

- Frontend: Next.js 16+, TypeScript, Tailwind CSS, Better Auth with JWT plugin
- Backend: Python FastAPI, SQLModel, Neon Serverless PostgreSQL
- No additional UI libraries or backend frameworks beyond specified stack
- Docker Compose for local development environment
- Responsive design required for all UI components

## Development Workflow Requirements

- Constitution → Specification → Planning → Implementation → Testing → Iteration
- All development must follow Spec-Driven Development (SDD) methodology
- Continuous integration with automated testing
- Comprehensive documentation for all features
- Version control with descriptive commit messages

## Non-Functional Requirements

- Clean code following TypeScript standards and PEP 8 guidelines
- Responsive UI supporting mobile and desktop views
- Proper error handling with appropriate HTTP status codes and user-friendly messages
- Basic accessibility compliance
- Performance targets: API response times under 500ms (p95)
- Proper logging and monitoring setup

## Governance

Constitution serves as the authoritative governance document for Phase II development; All code changes must comply with stated principles; Amendments require explicit justification and approval through specification process; Compliance verification must occur at each development phase; Deviations must be documented and approved through the specification workflow.

**Version**: v2.0 | **Ratified**: 2025-12-30 | **Last Amended**: 2025-12-30