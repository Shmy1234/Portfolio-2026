function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

const shades = ["#A9A496", "#67685D", "#45473F"];

const stars = (() => {
  const random = seeded(2028);
  return Array.from({ length: 120 }, () => ({
    x: Math.round(random() * 1600),
    y: Math.round(random() * 1000),
    r: [0.6, 0.9, 1.4][Math.floor(random() * 3)],
    fill: shades[Math.floor(random() * shades.length)],
  }));
})();

export function Starfield({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {stars.map((star, index) => (
        <circle key={index} cx={star.x} cy={star.y} r={star.r} fill={star.fill} />
      ))}
    </svg>
  );
}
