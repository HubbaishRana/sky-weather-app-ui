/*! Hourly · Next.js page · Motionmart · Sky pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put SkyHourly.tsx and sky-hourly.ts in components/sky/.
// SkyHourly starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import SkyHourly from '@/components/sky/SkyHourly';

export default function Page() {
  return (
    <main>
      <SkyHourly />
    </main>
  );
}
