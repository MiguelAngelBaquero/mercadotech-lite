import type { ReactNode } from "react";

// Imagen del producto: usa la URL si existe; si no, una ilustración
// generada según la categoría (sin depender de imágenes externas).

const THEMES: Record<string, { from: string; to: string; icon: ReactNode }> = {
  laptops: {
    from: "#6366f1",
    to: "#a855f7",
    icon: (
      <>
        <rect x="14" y="16" width="36" height="24" rx="2.5" />
        <path d="M8 46h48l-3 4H11z" />
      </>
    ),
  },
  celulares: {
    from: "#0ea5e9",
    to: "#6366f1",
    icon: (
      <>
        <rect x="21" y="8" width="22" height="48" rx="4" />
        <path d="M29 13h6M30 50h4" />
      </>
    ),
  },
  audio: {
    from: "#f43f5e",
    to: "#f97316",
    icon: (
      <>
        <path d="M14 38v-6a18 18 0 0 1 36 0v6" />
        <rect x="10" y="36" width="10" height="16" rx="3" />
        <rect x="44" y="36" width="10" height="16" rx="3" />
      </>
    ),
  },
  wearables: {
    from: "#10b981",
    to: "#06b6d4",
    icon: (
      <>
        <rect x="20" y="18" width="24" height="28" rx="7" />
        <path d="M25 18l2-10h10l2 10M25 46l2 10h10l2-10M32 26v6l4 3" />
      </>
    ),
  },
  tablets: {
    from: "#8b5cf6",
    to: "#ec4899",
    icon: (
      <>
        <rect x="14" y="10" width="36" height="44" rx="4" />
        <path d="M30 49h4" />
      </>
    ),
  },
  gaming: {
    from: "#1e293b",
    to: "#6366f1",
    icon: (
      <>
        <path d="M18 22h28a10 10 0 0 1 9.7 7.6l2.6 11A6 6 0 0 1 48 45l-5-5H21l-5 5a6 6 0 0 1-10.3-4.4l2.6-11A10 10 0 0 1 18 22z" />
        <path d="M20 29v8M16 33h8M42 31h.01M47 35h.01" />
      </>
    ),
  },
  monitores: {
    from: "#0f766e",
    to: "#22d3ee",
    icon: (
      <>
        <rect x="8" y="12" width="48" height="30" rx="3" />
        <path d="M26 52h12M32 42v10" />
      </>
    ),
  },
  accesorios: {
    from: "#f59e0b",
    to: "#ef4444",
    icon: (
      <>
        <rect x="20" y="10" width="24" height="44" rx="12" />
        <path d="M32 10v14M20 24h24" />
      </>
    ),
  },
};

export function ProductArt({
  category,
  name,
  imageUrl,
  className = "",
  size = "md",
}: {
  category: string;
  name: string;
  imageUrl?: string | null;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  if (imageUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- URLs libres cargadas desde el panel
      <img
        src={imageUrl}
        alt={name}
        className={`h-full w-full bg-white object-contain ${className}`}
        loading="lazy"
      />
    );
  }
  const theme = THEMES[category] ?? THEMES.accesorios;
  const iconSize = size === "sm" ? "w-8" : size === "lg" ? "w-40" : "w-24";
  return (
    <div
      role="img"
      aria-label={name}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${theme.from}, ${theme.to})` }}
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
      <div className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-black/10 blur-2xl" />
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`relative ${iconSize} drop-shadow-lg`}
        aria-hidden
      >
        {theme.icon}
      </svg>
    </div>
  );
}
