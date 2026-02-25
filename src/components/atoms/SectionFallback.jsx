export default function SectionFallback({ minHeight = "50vh" }) {
  return (
    <div
      className="section-fallback"
      style={{ minHeight }}
      aria-hidden="true"
    >
      <div className="section-fallback__pulse" />
    </div>
  );
}
