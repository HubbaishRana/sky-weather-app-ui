/*! Storm alert · Next.js page · Motionmart · Sky pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put SkyAlert.tsx and sky-alert.ts in components/sky/.
// SkyAlert starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import SkyAlert from '@/components/sky/SkyAlert';

export default function Page() {
  return (
    <main>
      <SkyAlert />
    </main>
  );
}
