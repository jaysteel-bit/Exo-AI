// Exo AI: the Exo character orb replaces Nod's ring-and-dot mark (see REBRAND.md).
export function BrandMark({ small = false }: { small?: boolean }) {
  return (
    <span
      className={`brand-glyph brand-glyph-exo ${small ? 'brand-glyph-small' : ''}`}
      aria-hidden="true"
    >
      <img src="/exo-orb.png" alt="" draggable={false} />
    </span>
  );
}
