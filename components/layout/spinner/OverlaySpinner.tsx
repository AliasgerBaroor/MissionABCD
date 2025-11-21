'use client';

import { Spinner } from './spinner';

type Props = {
  open: boolean;
  label?: string;
};

export default function OverlaySpinner({ open, label = 'Loading' }: Props) {
  if (!open) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className="fixed inset-0 z-50 flex items-center justify-center"
    >
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* centered spinner box */}
      <div className="relative z-10 flex flex-col items-center gap-3 rounded-lg p-6">
        {/* spinner */}
        <Spinner variant="infinite" width={32} height={32} />
        {/* optional text */}
        <div className="text-sm text-white/90">{label}…</div>
      </div>
    </div>
  );
}
