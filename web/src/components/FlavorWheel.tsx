// Gin flavor vocabulary + a tappable chip wheel. Used by the tasting
// guide (Learn) and the notes/review editor (quick-add flavors).
export interface FlavorGroup {
  label: string;
  color: string;
  notes: string[];
}
export const FLAVOR_GROUPS: FlavorGroup[] = [
  { label: "Juniper & Pine", color: "#2E6B4F", notes: ["Juniper", "Pine", "Resin", "Cypress"] },
  { label: "Citrus", color: "#C28A1D", notes: ["Lemon", "Orange Peel", "Grapefruit", "Lime", "Yuzu"] },
  { label: "Spice", color: "#8B4513", notes: ["Coriander", "Cardamom", "Black Pepper", "Cinnamon", "Cassia", "Sansho"] },
  { label: "Floral", color: "#7B5EA7", notes: ["Lavender", "Rose", "Chamomile", "Elderflower", "Cherry Blossom"] },
  { label: "Herbal & Green", color: "#7C8C5A", notes: ["Cucumber", "Mint", "Rosemary", "Green Tea", "Sage"] },
  { label: "Fruit", color: "#9E3A2A", notes: ["Apple", "Berry", "Sloe", "Plum", "Lingonberry"] },
  { label: "Earthy & Root", color: "#6B5D4A", notes: ["Angelica", "Orris", "Liquorice", "Earth"] },
  { label: "Sweet & Oak", color: "#A66A33", notes: ["Honey", "Vanilla", "Malt", "Oak", "Caramel"] },
];

export const ALL_NOTES = FLAVOR_GROUPS.flatMap((g) => g.notes);

interface Props {
  selected: string[];
  onToggle: (note: string) => void;
}

export default function FlavorWheel({ selected, onToggle }: Props) {
  return (
    <div className="flavor-wheel">
      {FLAVOR_GROUPS.map((g) => (
        <div key={g.label} className="fg-group">
          <div className="fg-label" style={{ color: g.color }}>{g.label}</div>
          <div className="tags">
            {g.notes.map((n) => (
              <button
                key={n}
                className={`tag${selected.includes(n) ? " solid" : ""}`}
                style={selected.includes(n) ? { background: g.color } : undefined}
                onClick={() => onToggle(n)}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
