interface GradientMeshProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function GradientMesh({ variant = 'light', className = '' }: GradientMeshProps) {
  const isDark = variant === 'dark';

  if (!isDark) {
    return (
      <div
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(19,3,144,0.05) 0%, transparent 45%, rgba(142,150,243,0.06) 100%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Base gradient — smooth diagonal sweep */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(145deg, #0B0733 0%, #130390 45%, #2313B8 70%, #0E026E 100%)',
        }}
      />

      {/* Top-right glow — creates depth and directionality */}
      <div
        className="absolute -top-[20%] -right-[10%] w-[70%] h-[80%] rounded-full"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(50,35,214,0.3) 0%, rgba(35,19,184,0.1) 45%, transparent 70%)',
        }}
      />

      {/* Soft center-right periwinkle accent */}
      <div
        className="absolute top-[25%] right-[5%] w-[50%] h-[55%] rounded-full"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(142,150,243,0.12) 0%, rgba(142,150,243,0.04) 40%, transparent 65%)',
        }}
      />
    </div>
  );
}
