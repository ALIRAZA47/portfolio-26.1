export default function TagPill({ children, tone = "default" }) {
  return <span className={`tag-pill tag-pill--${tone}`}>{children}</span>;
}
