function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round = (value: number) => Math.round(value * 10) / 10;

function build() {
  const random = seeded(20261211);
  const root = { x: 24, y: 210 };
  const mid = [120, 210, 300].map((y) => ({ x: 120, y: y + round((random() - 0.5) * 24) }));
  const leaves = mid.flatMap((node) =>
    [-34, 34].map((offset) => ({ x: 212, y: round(node.y + offset * 0.6 + (random() - 0.5) * 10), parent: node })),
  );
  const rows = leaves.map((_, index) => 150 + index * 24);

  const branches = [
    ...mid.map((node) => `M${root.x} ${root.y} C${root.x + 50} ${root.y} ${node.x - 50} ${node.y} ${node.x} ${node.y}`),
    ...leaves.map((leaf) => `M${leaf.parent.x} ${leaf.parent.y} C${leaf.parent.x + 46} ${leaf.parent.y} ${leaf.x - 46} ${leaf.y} ${leaf.x} ${leaf.y}`),
  ];

  const waves = leaves.map((leaf, index) => {
    const phase = random() * Math.PI * 2;
    const amplitude = 6 + random() * 10;
    const points: string[] = [];
    for (let x = 212; x <= 470; x += 4) {
      const t = (x - 212) / 258;
      const baseline = leaf.y + (rows[index] - leaf.y) * (t * t * (3 - 2 * t));
      const envelope = Math.sin(Math.PI * t);
      points.push(`${x} ${round(baseline + amplitude * envelope * Math.sin(x * 0.07 + phase))}`);
    }
    return `M${points.join(" L")} L496 ${rows[index]}`;
  });

  const cells = rows.flatMap((y, row) =>
    Array.from({ length: 6 }, (_, column) => ({
      x: 500 + column * 20,
      y: y - 8,
      level: round(0.12 + random() * 0.8),
      warm: random() > 0.9,
      key: `${row}-${column}`,
    })),
  );

  return { root, mid, leaves, branches, waves, cells };
}

const art = build();

export function SystemsArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 90 640 240"
      className={className}
      role="img"
      aria-label="Abstract drawing: lines branch out like a graph, settle into parallel waveforms and end in a grid of processing cells"
    >
      <g className="art-paths" fill="none" strokeLinecap="round">
        {art.branches.map((path) => (
          <path key={path} d={path} pathLength={1} className="art-line art-branch" vectorEffect="non-scaling-stroke" />
        ))}
        {art.waves.map((path) => (
          <path key={path} d={path} pathLength={1} className="art-line" vectorEffect="non-scaling-stroke" />
        ))}
      </g>
      <g fill="hsl(var(--art-ink))">
        {[art.root, ...art.mid, ...art.leaves].map((node) => (
          <circle key={`${node.x}-${node.y}`} cx={node.x} cy={node.y} r={2.6} />
        ))}
      </g>
      <g>
        {art.cells.map((cell) => (
          <rect
            key={cell.key}
            x={cell.x}
            y={cell.y}
            width={16}
            height={16}
            rx={2}
            className="art-cell"
            style={
              cell.warm
                ? { fill: "none", stroke: "hsl(var(--highlight))", strokeWidth: 1.4 }
                : { fill: "hsl(var(--art-ink))", fillOpacity: cell.level }
            }
          />
        ))}
      </g>
    </svg>
  );
}
