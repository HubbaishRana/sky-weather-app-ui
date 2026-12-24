/*! Radar · Next.js page · Motionmart · Sky pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put SkyRadar.tsx and sky-radar.ts in components/sky/.
// SkyRadar starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import SkyRadar from '@/components/sky/SkyRadar';

export default function Page() {
  return (
    <main>
      <SkyRadar />
    </main>
  );
}
