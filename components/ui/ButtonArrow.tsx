/** Directional icon independent of the display font's symbol coverage. */
export default function ButtonArrow({ direction = "out" }: { direction?: "out" | "right" | "down" }) {
  const angle = { out: -45, right: 0, down: 90 }[direction];
  return (
    <i aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path transform={`rotate(${angle} 12 12)`} d="M4 12h16m-7-7 7 7-7 7" />
      </svg>
    </i>
  );
}
