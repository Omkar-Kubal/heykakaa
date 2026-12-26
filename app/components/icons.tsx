import type { ReactNode } from "react";

function Icon({ size = 18, width = 2.6, children }: { size?: number; width?: number; children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export const ArrowRight = ({ size }: { size?: number }) => <Icon size={size}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>;
export const ArrowLeft = ({ size }: { size?: number }) => <Icon size={size}><path d="M19 12H5M11 6l-6 6 6 6" /></Icon>;
export const Check = ({ size, width = 3 }: { size?: number; width?: number }) => <Icon size={size} width={width}><path d="M5 13l5 5 9-11" /></Icon>;
export const Plus = () => <Icon width={3}><path d="M12 5v14M5 12h14" /></Icon>;
export const Close = () => <Icon size={22} width={2.8}><path d="M6 6l12 12M18 6L6 18" /></Icon>;
export const Play = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg>
);
