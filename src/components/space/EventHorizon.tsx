const CENTER = 500;
const HOLE = 150;
const TILT = -9;

const palette = ["#DCA86F", "#F1EDE3", "#B7B4A9", "#C98F55"];
const dashes = ["150 20 22 8", "90 14 16 5", "180 30 30 10", "140 25 70 15"];

const rings = Array.from({ length: 18 }, (_, index) => {
  const rx = 196 + index * 15;
  return {
    rx,
    ry: rx * 0.3,
    color: palette[index % palette.length],
    opacity: Math.max(0.14, 0.78 - index * 0.036),
    width: Math.max(0.7, 1.5 - index * 0.045),
    dash: dashes[index % dashes.length],
    drift: `${14 + index * 1.15}s`,
  };
});

const lensed = Array.from({ length: 6 }, (_, index) => ({
  r: 158 + index * 6.5,
  color: palette[(index + 1) % 3],
  opacity: 0.72 - index * 0.09,
}));

type Layer = "all" | "back" | "front";

function Rings({ clip }: { clip: string }) {
  return (
    <g transform={`rotate(${TILT} ${CENTER} ${CENTER})`} clipPath={`url(#${clip})`} fill="none">
      {rings.map((ring) => (
        <ellipse
          key={ring.rx}
          className="horizon-ring"
          cx={CENTER}
          cy={CENTER}
          rx={ring.rx}
          ry={ring.ry}
          stroke={ring.color}
          strokeOpacity={ring.opacity}
          strokeWidth={ring.width}
          strokeDasharray={ring.dash}
          style={{ ["--drift" as string]: ring.drift }}
        />
      ))}
    </g>
  );
}

export function EventHorizon({
  id,
  layer = "all",
  still = false,
  className,
}: {
  id: string;
  layer?: Layer;
  still?: boolean;
  className?: string;
}) {
  const back = `${id}-back`;
  const front = `${id}-front`;
  return (
    <svg
      viewBox="0 0 1000 1000"
      className={`${still ? "horizon-still " : ""}${className ?? ""}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={back} clipPathUnits="userSpaceOnUse">
          <rect x="-200" y="-200" width="1400" height={CENTER + 200} />
        </clipPath>
        <clipPath id={front} clipPathUnits="userSpaceOnUse">
          <rect x="-200" y={CENTER} width="1400" height="700" />
        </clipPath>
      </defs>
      {layer !== "front" && (
        <>
          <Rings clip={back} />
          <g fill="none">
            {lensed.map((arc) => (
              <path
                key={arc.r}
                d={`M ${CENTER - arc.r} ${CENTER} A ${arc.r} ${arc.r} 0 0 1 ${CENTER + arc.r} ${CENTER}`}
                stroke={arc.color}
                strokeOpacity={arc.opacity}
                strokeWidth="1.1"
                transform={`rotate(${TILT * 0.4} ${CENTER} ${CENTER})`}
              />
            ))}
          </g>
          <circle cx={CENTER} cy={CENTER} r={HOLE} fill="#070806" />
          <circle cx={CENTER} cy={CENTER} r={HOLE + 1.5} fill="none" stroke="#DCA86F" strokeOpacity="0.3" strokeWidth="1" />
        </>
      )}
      {layer !== "back" && <Rings clip={front} />}
    </svg>
  );
}
