/*! Sun and moon · Next.js page · Motionmart · Sky pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put SkySun.tsx and sky-sun.ts in components/sky/.
// SkySun starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import SkySun from '@/components/sky/SkySun';

export default function Page() {
  return (
    <main>
      <SkySun />
    </main>
  );
}
