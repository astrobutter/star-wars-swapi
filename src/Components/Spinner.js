// components/Spinner.jsx
export default function Spinner({ size = 48, label = "Loading…" }) {
  const px = typeof size === "number" ? `${size}px` : size;
  return (
    <div className="inline-flex items-center gap-4" role="status" aria-live="polite" aria-busy="true">
      <span
        className="inline-block animate-spin rounded-full border-2 border-current border-t-transparent"
        style={{ width: px, height: px }}
        aria-hidden="true"
      />
      {label && <span className="text-xl text-white">{label}</span>}
    </div>
  );
}
