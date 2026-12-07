// Identity placeholder shown while real product photos are not uploaded yet.
// Brand colours only (green/cream/gold from DESIGN.md), one simple jar SVG,
// no text baked in, no external images, no generated imagery.
// See README "رفع صور المنتجات" for how to replace it with real photos.
export default function ProductPlaceholder({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="flex aspect-[4/3] w-full items-center justify-center bg-brand-cream"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="h-24 w-24 text-brand-green"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* honey jar: lid + body + dipper line */}
        <rect x="42" y="18" width="36" height="12" rx="3" fill="#f2a93c" stroke="none" />
        <path d="M38 34h44v14c0 4-3 6-6 6H44c-3 0-6-2-6-6V34z" />
        <path d="M34 58c0-3 2-5 5-5h42c3 0 5 2 5 5v34c0 10-8 18-18 18h-16c-10 0-18-8-18-18V58z" />
        <path d="M48 78h24" stroke="#f2a93c" />
        <path d="M48 88h16" stroke="#f2a93c" />
      </svg>
    </div>
  );
}
