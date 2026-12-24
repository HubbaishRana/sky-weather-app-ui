/*! Today · Next.js page · Motionmart · Sky pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put SkyToday.tsx and sky-today.ts in components/sky/.
// SkyToday starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import SkyToday from '@/components/sky/SkyToday';

export default function Page() {
  return (
    <main>
      <SkyToday />
    </main>
  );
}
