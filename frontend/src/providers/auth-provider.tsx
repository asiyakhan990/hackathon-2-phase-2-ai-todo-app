'use client';

import { ReactNode } from 'react';

export default function AuthProvider({ children }: { children: ReactNode }) {
  // Better Auth manages session state internally
  // No provider wrapper is needed
  return <>{children}</>;
}