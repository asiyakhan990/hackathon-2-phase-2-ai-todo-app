---
id: 1
title: Create Todo App Constitution
stage: constitution
date: 2026-02-05
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: main
user: hackathon-participant
command: "/sp.constitution Full-Stack Web Application for The Evolution of Todo - Phase II"
labels: [constitution, spec, todo-app, hackathon]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - ".specify/memory/constitution.md"
tests:
 - none
---

## Prompt

```
/sp.constitution Full-Stack Web Application for The Evolution of Todo - Phase II
Target audience: Hackathon judges evaluating advanced agentic full-stack development, developers
building secure multi-user todo apps, and Al agents (Claude Code) implementing via Spec-Kit Plus in a
monorepo.

Focus: Create a comprehensive, authoritative constitution that officially transitions the project from
Phase I (in-memory console app) to Phase II (modern multi-user full-stack web application with
persistent storage). This document serves as the foundational governance for the entire Phase II,
defining high-level goals, requirements, security model, technology stack, monorepo structure, and
strict agentic development rules.

Success criteria:
- Clearly articulates the evolution: from single-user console to multi-user web with authentication and
Neon PostgreSQL persistence.
- Details the 5 core task features in web context, RESTful API endpoints, and mandatory user
isolation.
- Thoroughly explains JWT-based authentication bridge between Better Auth (Next.js frontend) and
FastAPI backend using shared BETTER_AUTH_SECRET.
- Defines monorepo organization with Spec-Kit Plus folder structure and layered CLAUDE.md files.
- Estabtishes no-manual-coding rule: all implementation via Claude Code agents and skills only.
- Generates a complete Markdown file (constitution.md) version v2.0 placed at repository root - ready
to guide all subsequent specs, plans, and agent actions.
- Reader/agent can fully understand project vision, constraints, and workflow solely from this
document.

Constraints:
- Format: Markdown with deeply structured sections (Project Overview, Core Requirements,
Authentication & Security, Non-Functional Requirements, Technology Stack and Tools, Development
- Workflow, Monorepo Structure, Guiding Principles, Deliverables and Success Criteria).
- Version: v2.0, include current date (December 30, 2025)
- Strictly monorepo structure with separate frontend/ and backend/ folders.
- Dependencies limited to: Next.js 16+ (App Router), TypeScript, Tailwind CSS, Better Auth (with JWT
plugin), Python FastAPI, SQLModel, Neon Serverless PostgreSQL.
- No additional Ul libraries or backend frameworks.
- Keep concise yet exhaustive (under 2500 words).
- Reference Phase I briefly as completed foundation without repeating console details.
- Timeline: Generate immediately to officially launch Phase II agentic development.

Specific Sections Required:
1. Project Overview - Summarize evolution to multi-user web app, MVP focus on core features + auth
+ persistence.
2. Core Requirements - Describe the 5 basic features (Add, Delete, Update, View, Mark Complete) in
web/multi-user context; list exact REST API endpoints with methods, paths, descriptions, and
authentication requirements.
3. Authentication & Security - Detail JWT solution: Better Auth issues tokens > frontend attaches to
headers > FastAPI middleware verifies and extracts user_id + enforces user isolation on all
operations; include shared secret usage and security benefits.
4. Non-Functional Requirements - Clean code (TypeScript standards, PEP 8), modularity, type safety,
responsive UI, error handling (HTTP codes, user-friendly messages), performance, accessibility
basics.
5. Technology Stack and Tools - List layers with exact technologies; include Claude Code, Spec-Kit
Plus, Docker Compose for local dev.
6. Development Workflow - Outline agentic dev stack: constitution specs > plan agents/skills +
implementation > testing > iteration; emphasize no manual coding.
7. Monorepo Structure - Provide complete folder layout including .spec-kit/config.yaml, specs/
subfolders (features/, api/, database/, ui/), layered CLAUDE.md files (root, frontend, backend),
frontend/ and backend/ code locations, docker-compose.yml.
8. Guiding Principles - Spec-first development, security by design (user isolation), simplicity,
maintainability, preparation for Phase III (chatbot), full process transparency for hackathon judging.
9. Deliverables and Success Criteria - Working full-stack app runnable via docker-compose; all
features functional via responsive UI and API; secure multi-user isolation; clean, agent-generated
code; comprehensive specs history; demo-ready with sample users/tasks.

Ensure language is formal, precise, and actionable. Use bullet points, tables (e.g., for API endpoints,
tech stack), and code snippets where helpful. The constitution must be self-contained and serve as the
primary reference for all Phase II agents.
```

## Response snapshot

Created the constitution file for the Full-Stack Web Application for The Evolution of Todo - Phase II, transitioning from Phase I (in-memory console app) to Phase II (modern multi-user full-stack web application with persistent storage). The constitution establishes the foundational governance for Phase II, defining high-level goals, requirements, security model, technology stack, monorepo structure, and strict agentic development rules.

Key accomplishments:
- Established core principles including Spec-First Development, Security by Design, Agentic Development, Type Safety, API Contract First, and Layered Monorepo Structure
- Defined authentication & security requirements for JWT-based authentication using Better Auth with shared BETTER_AUTH_SECRET
- Specified technology stack (Next.js 16+, TypeScript, Tailwind CSS, Better Auth, FastAPI, SQLModel, Neon PostgreSQL)
- Outlined development workflow requirements for Spec-Driven Development methodology
- Set non-functional requirements for clean code, responsive UI, error handling, and performance

The constitution serves as the authoritative governance document that all subsequent development must comply with.

## Outcome

- ✅ Impact: Created authoritative constitution v2.0 that defines governance for Phase II development
- 🧪 Tests: none
- 📁 Files: Updated .specify/memory/constitution.md with comprehensive constitution
- 🔁 Next prompts: Proceed with specification development based on constitution
- 🧠 Reflection: Constitution successfully captures all requirements from user input and provides clear governance framework

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): Begin specification development following constitution guidelines