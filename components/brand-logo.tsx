import React from 'react';

export const OWNER_NAME = 'Jelan';

export function BrandLogo({ size = 28, className = '' }: { size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/myjt-logo.svg"
      alt="Logo MYJT"
      width={size}
      height={size}
      draggable={false}
      className={`shrink-0 rounded-lg ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

export function BrandWordmark({
  size = 'md',
  className = '',
}: {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const logo = size === 'lg' ? 40 : size === 'md' ? 28 : 24;
  const text = size === 'lg' ? 'text-2xl' : size === 'md' ? 'text-lg' : 'text-base';
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <BrandLogo size={logo} />
      <span className={`font-display font-extrabold tracking-[0.04em] leading-none brand-gradient-text ${text}`}>
        MYJT
      </span>
    </span>
  );
}

export function OwnerBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400 ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-violet-500 shadow-[0_0_8px_2px_rgba(139,92,246,0.7)]" />
      Owner
      <span className="font-display font-bold text-violet-600 dark:text-violet-300">{OWNER_NAME}</span>
    </span>
  );
}
