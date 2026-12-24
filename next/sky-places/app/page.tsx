/*! Places · Next.js page · Motionmart · Sky pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put SkyPlaces.tsx and sky-places.ts in components/sky/.
// SkyPlaces starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import SkyPlaces from '@/components/sky/SkyPlaces';

export default function Page() {
  return (
    <main>
      <SkyPlaces />
    </main>
  );
}
