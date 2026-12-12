const USER = "Shmy1234";
const ENDPOINT = `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`;
const LEVELS = ["#1E211C", "#4B3A26", "#7E5B35", "#B47F49", "#DCA86F"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MOBILE_WEEKS = 22;

interface Day {
  date: string;
  count: number;
  level: number;
}

interface Activity {
  total: number;
  days: Day[];
}

async function loadActivity(): Promise<Activity | null> {
  try {
    const response = await fetch(ENDPOINT, {
      next: { revalidate: 43200 },
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) return null;
    const data = await response.json();
    const days: Day[] = Array.isArray(data?.contributions) ? data.contributions : [];
    const total = Number(data?.total?.lastYear);
    if (days.length === 0 || !Number.isFinite(total)) return null;
    return { total, days };
  } catch {
    return null;
  }
}

function toWeeks(days: Day[]) {
  const today = new Date().toISOString().slice(0, 10);
  const past = days.filter((day) => day.date <= today).slice(-371);
  const lead = new Date(`${past[0].date}T00:00:00Z`).getUTCDay();
  const cells: (Day | null)[] = [...Array.from({ length: lead }, () => null), ...past];
  const weeks: (Day | null)[][] = [];
  for (let index = 0; index < cells.length; index += 7) weeks.push(cells.slice(index, index + 7));
  return weeks;
}

function monthLabel(week: (Day | null)[]) {
  const first = week.find((day) => day?.date.endsWith("-01"));
  return first ? MONTHS[Number(first.date.slice(5, 7)) - 1] : "";
}

const profileLink = (
  <a
    href={`https://github.com/${USER}`}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex min-h-11 items-center gap-1 text-[15px] font-medium text-accent underline decoration-border underline-offset-[6px] hover:decoration-accent"
  >
    {USER} on GitHub <span aria-hidden="true">↗</span>
  </a>
);

export async function GithubContributions() {
  const activity = await loadActivity();

  if (!activity) {
    return (
      <div data-contributions="fallback">
        <h3 className="font-heading text-2xl text-foreground">GitHub activity</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-foreground">
          The contribution graph could not be loaded right now. The full history is on GitHub.
        </p>
        {profileLink}
      </div>
    );
  }

  const weeks = toWeeks(activity.days);
  const total = activity.total.toLocaleString("en-US");
  const older = (index: number) => (index < weeks.length - MOBILE_WEEKS ? "max-sm:hidden" : "");

  return (
    <div data-contributions="live">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h3 className="font-heading text-2xl text-foreground">GitHub activity</h3>
        {profileLink}
      </div>
      <p className="mt-1 text-[15px] text-foreground">
        {total} contributions in the last year
      </p>
      <div className="mt-4 overflow-x-auto pb-2">
        <div className="inline-grid gap-[3px]" role="img" aria-label={`GitHub contribution graph for ${USER}: ${total} contributions in the last year`}>
          <div className="grid grid-flow-col auto-cols-[11px] gap-[3px] font-mono text-[10px] text-secondary" aria-hidden="true">
            {weeks.map((week, index) => (
              <span key={index} className={`h-4 overflow-visible whitespace-nowrap ${older(index)}`}>
                {monthLabel(week)}
              </span>
            ))}
          </div>
          <div className="grid grid-flow-col auto-cols-[11px] grid-rows-[repeat(7,11px)] gap-[3px]">
            {weeks.flatMap((week, index) =>
              week.map((day, dayIndex) => (
                <span
                  key={`${index}-${dayIndex}`}
                  className={`rounded-[2px] ${older(index)}`}
                  style={{ background: day ? LEVELS[Math.min(4, Math.max(0, day.level))] : "transparent" }}
                />
              )),
            )}
          </div>
        </div>
      </div>
      <div className="mt-2 flex items-center gap-2 font-mono text-[11px] text-secondary" aria-hidden="true">
        Less
        {LEVELS.map((color) => (
          <span key={color} className="h-[11px] w-[11px] rounded-[2px]" style={{ background: color }} />
        ))}
        More
      </div>
    </div>
  );
}
