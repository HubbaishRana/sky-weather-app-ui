/*! Welcome · Next.js page · Motionmart · Sky pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put SkyWelcome.tsx and sky-welcome.ts in components/sky/.
// SkyWelcome starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import SkyWelcome from '@/components/sky/SkyWelcome';

export default function Page() {
  return (
    <main>
      <SkyWelcome />
    </main>
  );
}
