export default function NodeGraph() {
  const nodes = [
    { x: 40, y: 40 },
    { x: 140, y: 20 },
    { x: 230, y: 70 },
    { x: 90, y: 120 },
    { x: 200, y: 160 },
    { x: 20, y: 190 },
    { x: 260, y: 200 },
  ];

  const edges: [number, number][] = [
    [0, 1],
    [1, 2],
    [0, 3],
    [1, 3],
    [3, 4],
    [2, 4],
    [3, 5],
    [4, 6],
  ];

  return (
    <svg
      viewBox="0 0 280 220"
      className="w-full h-full opacity-70"
      aria-hidden="true"
      focusable="false"
    >
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="#C1592D"
          strokeOpacity={0.25}
          strokeWidth={1}
        />
      ))}
      {nodes.map((n, i) => (
        <circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={i % 3 === 0 ? 5 : 3.5}
          fill={i % 3 === 0 ? "#C1592D" : "#E8A65A"}
          className="animate-drift"
          style={{ animationDelay: `${i * 0.6}s` }}
        />
      ))}
    </svg>
  );
}
