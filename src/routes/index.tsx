import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Trash2,
  Activity,
  AlertTriangle,
  Clock,
  Users,
  TrendingUp,
  MapPin,
  CheckCircle2,
  RefreshCw,
  X,
  ArrowRight,
  Navigation,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Smart Waste Management Dashboard | Campus Bin Monitoring" },
      {
        name: "description",
        content:
          "Prototype dashboard for campus cleaning staff: monitor smart bin fill levels, predicted time to full, and collection priority at a glance.",
      },
      { property: "og:title", content: "Smart Waste Management Dashboard" },
      {
        property: "og:description",
        content:
          "Campus smart bin monitoring and collection prioritization prototype for a Design Thinking project.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

type Level = "Low" | "Medium" | "High";
type Status = "Normal" | "Filling Soon" | "Action Required";

type Bin = {
  id: string;
  location: string;
  fill: number;
  crowd: Level;
  usage: Level;
  minutesToFull: number;
  x: number;
  y: number;
};

const INITIAL_BINS: Bin[] = [
  { id: "Bin 01", location: "Library", fill: 42, crowd: "Low", usage: "Low", minutesToFull: 300, x: 12, y: 18 },
  { id: "Bin 02", location: "Block A", fill: 55, crowd: "Medium", usage: "Medium", minutesToFull: 180, x: 36, y: 12 },
  { id: "Bin 03", location: "Canteen", fill: 78, crowd: "High", usage: "High", minutesToFull: 60, x: 62, y: 20 },
  { id: "Bin 04", location: "Food Court", fill: 92, crowd: "High", usage: "High", minutesToFull: 20, x: 84, y: 30 },
  { id: "Bin 05", location: "Auditorium", fill: 48, crowd: "Low", usage: "Low", minutesToFull: 240, x: 20, y: 44 },
  { id: "Bin 06", location: "Block B", fill: 63, crowd: "Medium", usage: "Medium", minutesToFull: 120, x: 44, y: 40 },
  { id: "Bin 07", location: "Seminar Hall", fill: 81, crowd: "Medium", usage: "High", minutesToFull: 50, x: 68, y: 48 },
  { id: "Bin 08", location: "Cafeteria", fill: 87, crowd: "High", usage: "High", minutesToFull: 35, x: 88, y: 58 },
  { id: "Bin 09", location: "Sports Complex", fill: 38, crowd: "Low", usage: "Low", minutesToFull: 360, x: 14, y: 72 },
  { id: "Bin 10", location: "Main Entrance", fill: 52, crowd: "Medium", usage: "Medium", minutesToFull: 180, x: 38, y: 80 },
  { id: "Bin 11", location: "Block C", fill: 74, crowd: "Medium", usage: "Medium", minutesToFull: 90, x: 62, y: 76 },
  { id: "Bin 12", location: "Student Lounge", fill: 96, crowd: "High", usage: "High", minutesToFull: 10, x: 86, y: 86 },
];

function statusOf(fill: number): Status {
  if (fill >= 90) return "Action Required";
  if (fill >= 70) return "Filling Soon";
  return "Normal";
}

function priorityOf(bin: Bin): "HIGH" | "MEDIUM" | "LOW" {
  if (bin.fill >= 90 || bin.minutesToFull <= 20) return "HIGH";
  if (bin.fill >= 70 || bin.minutesToFull <= 60) return "MEDIUM";
  return "LOW";
}

/** Simulated prediction: fill headroom divided by an estimated usage rate. */
function predictMinutes(bin: Bin): number {
  const rate = { Low: 0.12, Medium: 0.28, High: 0.55 }[bin.usage] +
    { Low: 0.05, Medium: 0.15, High: 0.3 }[bin.crowd];
  return Math.max(5, Math.round((100 - bin.fill) / rate));
}

function formatEta(min: number) {
  if (min < 60) return `~${min} min`;
  const hrs = min / 60;
  return `~${Number.isInteger(hrs) ? hrs : hrs.toFixed(1)} hrs`;
}

const statusStyles: Record<Status, { dot: string; chip: string; bar: string; ring: string }> = {
  Normal: {
    dot: "bg-ok",
    chip: "bg-ok-soft text-ok",
    bar: "bg-ok",
    ring: "ring-ok/30",
  },
  "Filling Soon": {
    dot: "bg-warn",
    chip: "bg-warn-soft text-warn-foreground",
    bar: "bg-warn",
    ring: "ring-warn/40",
  },
  "Action Required": {
    dot: "bg-alert",
    chip: "bg-alert-soft text-alert",
    bar: "bg-alert",
    ring: "ring-alert/40",
  },
};

function StatusChip({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[status].chip}`}
    >
      <span className={`size-1.5 rounded-full ${statusStyles[status].dot}`} />
      {status}
    </span>
  );
}

function FillBar({ fill, status }: { fill: number; status: Status }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-2 w-full min-w-16 overflow-hidden rounded-full bg-secondary">
        <div className={`h-full rounded-full ${statusStyles[status].bar}`} style={{ width: `${fill}%` }} />
      </div>
      <span className="w-10 shrink-0 text-right text-xs font-semibold tabular-nums">{fill}%</span>
    </div>
  );
}

function Dashboard() {
  const [bins, setBins] = useState<Bin[]>(INITIAL_BINS);
  const [filter, setFilter] = useState<"All" | Status>("All");
  const [selected, setSelected] = useState<string | null>(null);
  const [updated, setUpdated] = useState("Just now");

  const counts = useMemo(() => {
    const c = { total: bins.length, Normal: 0, "Filling Soon": 0, "Action Required": 0 };
    bins.forEach((b) => (c[statusOf(b.fill)] += 1));
    return c;
  }, [bins]);

  const visible = filter === "All" ? bins : bins.filter((b) => statusOf(b.fill) === filter);

  const priority = useMemo(
    () =>
      [...bins]
        .filter((b) => statusOf(b.fill) !== "Normal")
        .sort((a, b) => b.fill - a.fill)
        .slice(0, 6),
    [bins],
  );

  const nextAction = useMemo(() => {
    const needsCollection = bins.filter((b) => statusOf(b.fill) !== "Normal");
    if (needsCollection.length === 0) return null;
    const rank = { HIGH: 3, MEDIUM: 2, LOW: 1 };
    return [...needsCollection].sort((a, b) => {
      const diff = rank[priorityOf(b)] - rank[priorityOf(a)];
      if (diff !== 0) return diff;
      return b.fill - a.fill;
    })[0];
  }, [bins]);

  const critical = priority[0];
  const selectedBin = bins.find((b) => b.id === selected) ?? null;

  function markCollected(id: string) {
    setBins((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, fill: 10, minutesToFull: predictMinutes({ ...b, fill: 10 }) } : b,
      ),
    );
    setSelected(null);
    setUpdated("Just now");
  }

  function simulate() {
    setBins((prev) => {
      const picks = new Set<number>();
      while (picks.size < 3) picks.add(Math.floor(Math.random() * prev.length));
      return prev.map((b, i) => {
        if (!picks.has(i)) return b;
        const bump = 6 + Math.floor(Math.random() * 14);
        const fill = Math.min(99, b.fill + bump);
        return { ...b, fill, minutesToFull: predictMinutes({ ...b, fill }) };
      });
    });
    setUpdated("Just now");
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-5 py-6 md:px-8 md:py-10">
        {/* Header */}
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
          <div className="flex items-start gap-3">
            <span className="mt-1 grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary">
              <Trash2 className="size-5" />
            </span>
            <div>
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                Smart Waste Management Dashboard
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Campus Smart Bin Monitoring &amp; Collection Prioritization
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={simulate}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
            >
              <RefreshCw className="size-4" />
              Simulate Sensor Update
            </button>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Last updated: {updated}</p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-ok">
                <span className="size-2 animate-pulse rounded-full bg-ok" />
                System Online
              </p>
            </div>
          </div>
        </header>

        <p className="mt-4 rounded-xl bg-secondary px-4 py-2.5 text-xs text-muted-foreground">
          Design Thinking prototype — all readings are simulated sample data, not live sensors.
        </p>

        {/* Summary cards */}
        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            label="Total Smart Bins"
            value={counts.total}
            sub="Across campus"
            icon={<Trash2 className="size-4" />}
            tone="neutral"
          />
          <SummaryCard
            label="Normal"
            value={counts.Normal}
            sub="Operating normally"
            icon={<CheckCircle2 className="size-4" />}
            tone="ok"
          />
          <SummaryCard
            label="Filling Soon"
            value={counts["Filling Soon"]}
            sub="Requires monitoring"
            icon={<Activity className="size-4" />}
            tone="warn"
          />
          <SummaryCard
            label="Action Required"
            value={counts["Action Required"]}
            sub="Collection needed"
            icon={<AlertTriangle className="size-4" />}
            tone="alert"
          />
        </section>

        {/* Recommended next action */}
        {nextAction && (
          <section className="mt-6">
            <div className="flex items-center gap-4 rounded-2xl border border-alert/30 bg-alert-soft px-5 py-4 shadow-sm">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-alert/15 text-alert">
                <Navigation className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold uppercase tracking-wide text-alert">
                  Recommended next action
                </p>
                <p className="truncate text-base font-bold text-foreground">
                  Next collection: {nextAction.id} — {nextAction.location}
                </p>
                <p className="text-sm text-muted-foreground">
                  {nextAction.fill}% full · {formatEta(nextAction.minutesToFull)} to full · {priorityOf(nextAction)} priority
                </p>
              </div>
              <ArrowRight className="size-5 shrink-0 text-alert" />
            </div>
          </section>
        )}

        {/* Campus overview */}
        <section className="mt-8">
          <SectionTitle icon={<MapPin className="size-4" />} title="Campus Bin Overview" />
          <div className="rounded-2xl border border-border bg-card p-4 shadow-sm md:p-6">
            <div className="relative h-[420px] w-full overflow-hidden rounded-xl bg-secondary/60 [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--border)_70%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--border)_70%,transparent)_1px,transparent_1px)] [background-size:44px_44px]">
              {bins.map((b) => {
                const s = statusOf(b.fill);
                return (
                  <button
                    key={b.id}
                    onClick={() => setSelected(b.id)}
                    style={{ left: `${b.x}%`, top: `${b.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-card px-3 py-2 text-left shadow-sm ring-4 transition-transform hover:scale-105 ${statusStyles[s].ring}`}
                  >
                    <span className="flex items-center gap-2">
                      <span className={`size-2.5 rounded-full ${statusStyles[s].dot}`} />
                      <span className="text-xs font-semibold">{b.id}</span>
                    </span>
                    <span className="mt-0.5 block text-[11px] text-muted-foreground">
                      {b.location} · {b.fill}%
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
              <Legend color="bg-ok" label="Normal" />
              <Legend color="bg-warn" label="Filling Soon" />
              <Legend color="bg-alert" label="Action Required" />
              <span>Click any bin for details.</span>
            </div>
          </div>
        </section>

        {/* Live monitoring */}
        <section className="mt-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <SectionTitle icon={<Activity className="size-4" />} title="Live Bin Monitoring" flush />
            <div className="flex flex-wrap gap-2">
              {(["All", "Normal", "Filling Soon", "Action Required"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    filter === f
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
            <table className="w-full min-w-[900px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-3 font-semibold">Bin ID</th>
                  <th className="px-4 py-3 font-semibold">Location</th>
                  <th className="w-52 px-4 py-3 font-semibold">Fill level</th>
                  <th className="px-4 py-3 font-semibold">Crowd</th>
                  <th className="px-4 py-3 font-semibold">Usage</th>
                  <th className="px-4 py-3 font-semibold">Predicted full</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Priority</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((b) => {
                  const s = statusOf(b.fill);
                  return (
                    <tr
                      key={b.id}
                      onClick={() => setSelected(b.id)}
                      className="cursor-pointer border-b border-border/70 last:border-0 hover:bg-secondary/60"
                    >
                      <td className="px-4 py-3 font-semibold">{b.id}</td>
                      <td className="px-4 py-3 text-muted-foreground">{b.location}</td>
                      <td className="px-4 py-3">
                        <FillBar fill={b.fill} status={s} />
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{b.crowd}</td>
                      <td className="px-4 py-3 text-muted-foreground">{b.usage}</td>
                      <td className="px-4 py-3 tabular-nums">{formatEta(b.minutesToFull)}</td>
                      <td className="px-4 py-3">
                        <StatusChip status={s} />
                      </td>
                      <td className="px-4 py-3 text-xs font-bold">{priorityOf(b)}</td>
                    </tr>
                  );
                })}
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-10 text-center text-muted-foreground">
                      No bins in this category right now.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Prediction + priority */}
        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <div>
            <SectionTitle icon={<TrendingUp className="size-4" />} title="Smart Fill Prediction" />
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <p className="text-sm text-muted-foreground">
                Prototype prediction: Estimated time to full is calculated using simulated fill level, usage pattern and crowd activity.
              </p>

              {critical && (
                <div className="mt-4 rounded-xl border border-alert/30 bg-alert-soft p-4">
                  <div className="flex items-center gap-2 text-alert">
                    <AlertTriangle className="size-4" />
                    <span className="text-sm font-bold">
                      {critical.id} – {critical.location}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                    <Stat label="Current fill" value={`${critical.fill}%`} />
                    <Stat label="Crowd" value={critical.crowd} />
                    <Stat label="Usage" value={critical.usage} />
                    <Stat label="Est. time to full" value={formatEta(critical.minutesToFull)} />
                  </div>
                  <p className="mt-3 text-xs font-bold text-alert">
                    Collection priority: {priorityOf(critical)}
                  </p>
                </div>
              )}

              <div className="mt-5 space-y-3">
                {[...bins]
                  .sort((a, b) => a.minutesToFull - b.minutesToFull)
                  .slice(0, 5)
                  .map((b) => {
                    const s = statusOf(b.fill);
                    const width = Math.max(6, 100 - Math.min(100, (b.minutesToFull / 360) * 100));
                    return (
                      <div key={b.id} className="flex items-center gap-3 text-xs">
                        <span className="w-28 shrink-0 text-muted-foreground">
                          {b.id} · {b.location}
                        </span>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                          <div className={`h-full rounded-full ${statusStyles[s].bar}`} style={{ width: `${width}%` }} />
                        </div>
                        <span className="w-16 shrink-0 text-right font-semibold tabular-nums">
                          {formatEta(b.minutesToFull)}
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>

          <div>
            <SectionTitle icon={<Clock className="size-4" />} title="Priority Collection" />
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <p className="text-sm text-muted-foreground">Collect these bins first, in this order.</p>
              <ol className="mt-4 space-y-3">
                {priority.map((b, i) => {
                  const s = statusOf(b.fill);
                  return (
                    <li key={b.id}>
                      <button
                        onClick={() => setSelected(b.id)}
                        className="flex w-full items-center gap-4 rounded-xl border border-border p-3 text-left transition-colors hover:bg-secondary/60"
                      >
                        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-secondary text-sm font-bold">
                          {i + 1}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold">
                            {b.id} – {b.location}
                          </span>
                          <span className="block text-xs text-muted-foreground">
                            {b.fill}% full · Estimated full {formatEta(b.minutesToFull)}
                          </span>
                        </span>
                        <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${statusStyles[s].chip}`}>
                          {priorityOf(b)}
                        </span>
                      </button>
                    </li>
                  );
                })}
                {priority.length === 0 && (
                  <li className="rounded-xl bg-ok-soft p-4 text-sm font-medium text-ok">
                    All bins are operating normally. Nothing to collect right now.
                  </li>
                )}
              </ol>
            </div>
          </div>
        </section>

        {/* Concept flow */}
        <section className="mt-8">
          <SectionTitle icon={<ArrowRight className="size-4" />} title="How It Works" />
          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-card p-5 text-xs font-medium shadow-sm">
            {[
              "Smart Dustbin Sensors",
              "Fill + Usage + Crowd",
              "Smart Fill Prediction",
              "Bin Status",
              "Collection Priority",
              "Staff Know Where To Go First",
            ].map((step, i, arr) => (
              <span key={step} className="flex items-center gap-2">
                <span className="rounded-lg bg-secondary px-3 py-2">{step}</span>
                {i < arr.length - 1 && <ArrowRight className="size-3.5 text-muted-foreground" />}
              </span>
            ))}
          </div>
        </section>

        <footer className="mt-10 border-t border-border pt-5 text-xs text-muted-foreground">
          Smart Waste Management — Design Thinking prototype. Simulated data only; no live sensor or
          campus system connection.
        </footer>
      </div>

      {/* Detail modal */}
      {selectedBin && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold">
                  {selectedBin.id} – {selectedBin.location}
                </h3>
                <div className="mt-2">
                  <StatusChip status={statusOf(selectedBin.fill)} />
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="mt-5">
              <FillBar fill={selectedBin.fill} status={statusOf(selectedBin.fill)} />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <Stat label="Crowd level" value={selectedBin.crowd} />
              <Stat label="Usage level" value={selectedBin.usage} />
              <Stat label="Predicted full" value={formatEta(selectedBin.minutesToFull)} />
              <Stat label="Priority" value={priorityOf(selectedBin)} />
            </div>

            <div className="mt-5 rounded-xl bg-secondary p-4">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <Users className="size-4 text-muted-foreground" />
                Why this priority?
              </p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {statusOf(selectedBin.fill) === "Normal"
                  ? "Fill level, usage pattern and crowd activity are all within normal range, so this bin can wait."
                  : "High current fill level combined with high usage and crowd activity indicates that the bin is likely to reach capacity soon."}
              </p>
            </div>

            <button
              onClick={() => markCollected(selectedBin.id)}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ok px-4 py-2.5 text-sm font-semibold text-ok-foreground transition-opacity hover:opacity-90"
            >
              <CheckCircle2 className="size-4" />
              Mark as Collected
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

function SummaryCard({
  label,
  value,
  sub,
  icon,
  tone,
}: {
  label: string;
  value: number;
  sub: string;
  icon: React.ReactNode;
  tone: "neutral" | "ok" | "warn" | "alert";
}) {
  const tones = {
    neutral: "bg-secondary text-foreground",
    ok: "bg-ok-soft text-ok",
    warn: "bg-warn-soft text-warn-foreground",
    alert: "bg-alert-soft text-alert",
  } as const;
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <span className={`grid size-8 place-items-center rounded-lg ${tones[tone]}`}>{icon}</span>
      </div>
      <p className="mt-3 text-4xl font-bold tabular-nums">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{sub}</p>
    </div>
  );
}

function SectionTitle({
  title,
  icon,
  flush,
}: {
  title: string;
  icon: React.ReactNode;
  flush?: boolean;
}) {
  return (
    <h2 className={`flex items-center gap-2 text-lg font-bold ${flush ? "" : "mb-3"}`}>
      <span className="text-muted-foreground">{icon}</span>
      {title}
    </h2>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-sm font-bold">{value}</p>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`size-2.5 rounded-full ${color}`} />
      {label}
    </span>
  );
}
