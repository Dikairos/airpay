const SIZE = 29;
const FINDER_ORIGINS = [
  [1, 1],
  [1, 21],
  [21, 1],
] as const;

function isFinderModule(row: number, column: number) {
  for (const [top, left] of FINDER_ORIGINS) {
    const localRow = row - top;
    const localColumn = column - left;

    if (localRow >= 0 && localRow < 7 && localColumn >= 0 && localColumn < 7) {
      return (
        localRow === 0 ||
        localRow === 6 ||
        localColumn === 0 ||
        localColumn === 6 ||
        (localRow >= 2 &&
          localRow <= 4 &&
          localColumn >= 2 &&
          localColumn <= 4)
      );
    }
  }

  return null;
}

function isDarkModule(row: number, column: number) {
  const finderModule = isFinderModule(row, column);

  if (finderModule !== null) {
    return finderModule;
  }

  if (row === 8 || column === 8) {
    return (row + column) % 2 === 0;
  }

  return (row * 17 + column * 31 + row * column * 7) % 11 < 5;
}

export default function MockQrCode() {
  return (
    <svg
      className="mock-qr-code"
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      role="img"
      aria-label="Mock payment QR code"
      shapeRendering="crispEdges"
    >
      <rect width={SIZE} height={SIZE} fill="#fff" />
      {Array.from({ length: SIZE }, (_, row) =>
        Array.from({ length: SIZE }, (_, column) =>
          isDarkModule(row, column) ? (
            <rect
              key={`${row}-${column}`}
              x={column}
              y={row}
              width="1"
              height="1"
              fill="#080a0c"
            />
          ) : null,
        ),
      )}
    </svg>
  );
}
