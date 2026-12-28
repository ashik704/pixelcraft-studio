const row = (fill: string) => (
  <svg viewBox="0 0 100 20" className="h-5 w-25 max-w-none" aria-hidden="true">
    {[0, 20, 40, 60, 80].map((x) => <path key={x} transform={`translate(${x})`} d="M10 2l2.400 5 5.500.7-4 3.800 1 5.500-4.900-2.700L5.100 17l1-5.500-4-3.800 5.500-.7z" fill={fill} stroke={fill} strokeWidth="1.500" strokeLinejoin="round" />)}
  </svg>
);

export function Stars({ value }: { value: number }) {
  const score = Math.max(0, Math.min(5, value));
  return (
    <span role="img" aria-label={`${score} / 5`} className="relative inline-block shrink-0">
      {row("#E4DAF2")}
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${score * 20}%` }}>{row("#F5A300")}</span>
    </span>
  );
}
