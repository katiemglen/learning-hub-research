"use client";

interface PriorityItem {
  decision?: string;
  feature?: string;
  recommendation: string;
  rationale?: string;
  effort?: string;
}

interface PriorityTableProps {
  number: string;
  title: string;
  subtitle: string;
  color: string;
  items: PriorityItem[];
  hasEffort?: boolean;
}

export function PriorityTable({ number, title, subtitle, color, items, hasEffort }: PriorityTableProps) {
  const colorClasses: Record<string, { badge: string; border: string; bg: string }> = {
    green: { badge: "bg-green/20 text-green", border: "border-green/20", bg: "bg-green-dim" },
    accent: { badge: "bg-accent/20 text-accent", border: "border-accent/20", bg: "bg-accent-glow" },
    amber: { badge: "bg-amber/20 text-amber", border: "border-amber/20", bg: "bg-amber-dim" },
    cyan: { badge: "bg-cyan/20 text-cyan", border: "border-cyan/20", bg: "bg-cyan-dim" },
  };

  const c = colorClasses[color] || colorClasses.accent;

  return (
    <div className={`rounded-xl border ${c.border} ${c.bg} p-6 my-6`}>
      <div className="flex items-center gap-3 mb-4">
        <span className={`${c.badge} text-xs font-bold px-2.5 py-1 rounded-full`}>
          PRIORITY {number}
        </span>
        <div>
          <h4 className="font-semibold text-foreground">{title}</h4>
          <p className="text-xs text-muted">{subtitle}</p>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="research-table">
          <thead>
            <tr>
              <th>{items[0]?.decision !== undefined ? "Decision" : "Feature"}</th>
              <th>Recommendation</th>
              <th>{hasEffort ? "Effort" : "Rationale"}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={i}>
                <td className="font-medium">{item.decision || item.feature}</td>
                <td className="!text-accent !font-medium">{item.recommendation}</td>
                <td>{hasEffort ? item.effort : item.rationale}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
