---
id: "0005"
title: "Better-Auth-Provider-Fix"
stage: "general"
date: "2026-02-06"
surface: "agent"
model: "Sonnet 4.5"
feature: "none"
branch: "main"
user: "unknown"
command: "manual"
labels: ["better-auth", "provider", "typescript", "bug-fix"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - "frontend/src/providers/auth-provider.tsx"
  - "frontend/src/app/layout.tsx"
tests:
  - "none"
---

# Better Auth Provider Fix

## Context

Fixed incorrect usage of Better Auth provider pattern causing export resolution error.

## Situation

Better Auth doesn't use a provider pattern like other authentication libraries. The code was incorrectly trying to import and use a SessionProvider that doesn't exist in Better Auth. Better Auth manages session state internally through hooks and client-side mechanisms.

## Action

Successfully updated the code to remove the unnecessary provider wrapper:

1. Updated auth-provider.tsx to not use any provider wrapper
2. Updated layout.tsx to remove the AuthProvider wrapper entirely

## Results

- Removed incorrect SessionProvider import/export
- Better Auth now works without unnecessary provider wrapper
- Application should build successfully without export resolution errors

## Outcome Impact

The Next.js application should now build and run correctly with Better Auth integration working as intended.

## Tests Summary

Manual verification that Better Auth doesn't require a provider wrapper component.

## Files Summary

- Updated frontend/src/providers/auth-provider.tsx
- Updated frontend/src/app/layout.tsx

## Next Steps

- Verify the application builds and runs correctly
- Test authentication functionality with Better Auth

## Reflection Note

Different auth libraries have different patterns - some require providers, others manage state internally.

## Prompt Text

## Error Type
Build Error

## Error Message
Export SessionProvider doesn't exist in target module

## Build Output
./src/providers/auth-provider.tsx:3:1
Export SessionProvider doesn't exist in target module
  1 | 'use client';
  2 |
> 3 | import { SessionProvider } from 'better-auth/react';
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  4 | import { ReactNode } from 'react';
  5 |
  6 | export default function AuthProvider({ children }: { children: ReactNode }) {

The export SessionProvider was not found in module [project]/node_modules/better-auth/dist/client/react/index.mjs [app-client] (ecmascript).
Did you mean to import useStore?
All exports of the module are statically known (It doesn't have dynamic exports). So it's known statically that the requested export doesn't exist.

Import trace:
  Server Component:
    ./src/providers/auth-provider.tsx
    ./src/app/layout.tsx

Next.js version: 16.1.6 (Turbopack)

## Response Text

Fixed Better Auth integration by removing the unnecessary provider wrapper since Better Auth manages session state internally.

## Failure Modes Observed

Incorrect assumption that Better Auth requires a provider wrapper component.

## Next Experiment to Improve Quality

Research auth library patterns before implementation to avoid incorrect assumptions.