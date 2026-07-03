const ITEMS = [
  'Drywall & Plastering',
  'Suspended Ceilings',
  'Luxury Flooring',
  'Custom Joinery',
  'Painting & Wallcoverings',
  'Exterior Facades',
  'Glazing & Partitions',
  'Architectural Lighting',
];

// Infinite horizontal marquee — content is rendered twice and the track
// translates -50%, so the loop is seamless.
export default function Marquee() {
  return (
    <div className="marquee-band band band-dark" aria-hidden="true">
      <div className="marquee-track">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span className="marquee-item" key={i}>
            {item}
            <span className="marquee-dot">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
