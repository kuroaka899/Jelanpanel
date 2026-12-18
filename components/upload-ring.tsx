'use client';

import React from 'react';

export interface UploadRingState {
  percent: number;
  fileName: string;
  fileIndex: number;
  fileTotal: number;
  secondsLeft: number | null;
}

function formatEta(seconds: number | null): string {
  if (seconds === null || !Number.isFinite(seconds)) return 'menghitung...';
  if (seconds <= 1) return 'hampir selesai';
  if (seconds < 60) return `${Math.ceil(seconds)} detik lagi`;
  const m = Math.floor(seconds / 60);
  const s = Math.ceil(seconds % 60);
  return `${m} mnt ${s} dtk lagi`;
}

/**
 * Cincin upload: awalnya hitam, lalu putih berputar menutupi hitam sampai penuh.
 */
export default function UploadRing({ state }: { state: UploadRingState }) {
  const size = 148;
  const stroke = 12;
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, state.percent));
  const offset = circumference * (1 - pct / 100);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 backdrop-blur-sm px-6"
      role="alertdialog"
      aria-modal="true"
      aria-live="polite"
      aria-label="Sedang mengunggah file"
    >
      <div className="w-full max-w-xs rounded-2xl bg-[#0b0716] border border-violet-500/25 shadow-[0_0_60px_-10px_rgba(124,58,237,0.6)] p-6 flex flex-col items-center text-center">
        <div className="relative" style={{ width: size, height: size }}>
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="-rotate-90"
            aria-hidden="true"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke="#000000"
              strokeWidth={stroke}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke="#18132b"
              strokeWidth={1}
              opacity={0.9}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke="#ffffff"
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{ transition: 'stroke-dashoffset 0.25s linear' }}
            />
          </svg>
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="absolute inset-0 myjt-ring-spin myjt-ring-pulse"
            aria-hidden="true"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r + stroke / 2 + 5}
              fill="none"
              stroke="#8b5cf6"
              strokeWidth={2}
              strokeLinecap="round"
              strokeDasharray="22 400"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-3xl font-bold text-white tabular-nums leading-none">
              {Math.round(pct)}
              <span className="text-base text-zinc-400 font-semibold">%</span>
            </span>
          </div>
        </div>

        <div className="mt-5 text-sm font-semibold text-white">Mengunggah...</div>
        <div className="mt-1 max-w-full truncate text-xs font-mono text-zinc-400" title={state.fileName}>
          {state.fileName}
        </div>
        <div className="mt-3 text-[11px] text-zinc-500 tabular-nums">
          File {state.fileIndex} dari {state.fileTotal} · {formatEta(state.secondsLeft)}
        </div>
      </div>
    </div>
  );
}
