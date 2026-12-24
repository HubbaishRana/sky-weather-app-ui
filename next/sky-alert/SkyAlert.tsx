/*! Sky Alert · Motionmart · Sky pack · © 2026 Motionmart. No resale or redistribution. */
'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { accentStyle, createSkyAlert, type SkyAlert as Api, type SkyAlertOptions } from './sky-alert';

export type SkyAlertProps = Partial<SkyAlertOptions> & {
  className?: string;
  /** Component color (hex). Default #7cc4ff; ink color is picked automatically. */
  accent?: string;
};

/**
 * Storm alert. Pass the same options as createSkyAlert(); a ref gives you its API.
 * Changing a (non-function) prop re-creates the component; callbacks always call the latest prop.
 */
export const SkyAlert = forwardRef<Api | null, SkyAlertProps>(function SkyAlert({ className, accent, ...options }, ref) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  const latest = useRef(options);
  latest.current = options;
  const key = JSON.stringify(options, (_k, v) => (typeof v === 'function' ? undefined : v));
  useImperativeHandle(ref, () => api.current as Api, [key]);

  useEffect(() => {
    // callbacks forward to the latest props without re-creating the component
    const opts: Record<string, unknown> = { ...latest.current };
    for (const [k, v] of Object.entries(opts)) {
      if (typeof v === 'function') opts[k] = (...a: unknown[]) => (latest.current as Record<string, (...x: unknown[]) => unknown>)[k]?.(...a);
    }
    api.current = createSkyAlert(host.current!, opts as unknown as SkyAlertOptions);
    return () => api.current?.destroy();
  }, [key]);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default SkyAlert;
