/*! 10 days · Next.js page · Motionmart · Sky pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put SkyWeek.tsx and sky-week.ts in components/sky/.
// SkyWeek starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import SkyWeek from '@/components/sky/SkyWeek';

export default function Page() {
  return (
    <main>
      <SkyWeek />
    </main>
  );
}
