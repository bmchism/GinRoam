// Links from a tasting to the matching ready-made trips on roamthrough.com.
// Slugs are defined in the Roam app (scripts/spirit_trips.py and its templates).
const TRIPS = [
  { slug: "gin-england-5", name: "London, Hampshire and Plymouth", detail: "5 days in England" },
];

export default function TripCta() {
  return (
    <aside className="card trip-cta" aria-label="See where gin is made">
      <h2>See where gin is made</h2>
      <p className="muted">Free day-by-day plans on Roam Through. Opens in a new tab.</p>
      {TRIPS.map((t) => (
        <a key={t.slug} className="btn block" href={`https://www.roamthrough.com/explore/${t.slug}?utm_source=ginroam`} target="_blank" rel="noopener">
          {t.name}<small>{t.detail}</small>
        </a>
      ))}
    </aside>
  );
}
