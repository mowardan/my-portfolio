/**
 * Stamp — a reusable postage-stamp frame with perforated edges generated as
 * a clip-path. Inspired by dqnamo Lab's Stamp experiment and adapted to the
 * portfolio's paper, ink, and red-accent system.
 */

function clamp(value, minimum, maximum) {
  return Math.min(Math.max(value, minimum), maximum);
}

function toCssLength(value) {
  return typeof value === 'number' ? `${value}px` : value;
}

function createStampClipPath({ depth, horizontalCount, verticalCount }) {
  const resolvedDepth = clamp(depth, 0, 10);
  const hCount = clamp(Math.round(horizontalCount), 4, 32);
  const vCount = clamp(Math.round(verticalCount), 4, 40);
  const hStep = 100 / hCount;
  const vStep = 100 / vCount;
  const points = [[0, 0]];

  for (let i = 0; i < hCount; i += 1) {
    const start = i * hStep;
    points.push([start + hStep * 0.25, 0]);
    points.push([start + hStep * 0.5, resolvedDepth]);
    points.push([start + hStep * 0.75, 0]);
    points.push([start + hStep, 0]);
  }

  for (let i = 0; i < vCount; i += 1) {
    const start = i * vStep;
    points.push([100, start + vStep * 0.25]);
    points.push([100 - resolvedDepth, start + vStep * 0.5]);
    points.push([100, start + vStep * 0.75]);
    points.push([100, start + vStep]);
  }

  for (let i = 0; i < hCount; i += 1) {
    const start = 100 - i * hStep;
    points.push([start - hStep * 0.25, 100]);
    points.push([start - hStep * 0.5, 100 - resolvedDepth]);
    points.push([start - hStep * 0.75, 100]);
    points.push([start - hStep, 100]);
  }

  for (let i = 0; i < vCount; i += 1) {
    const start = 100 - i * vStep;
    points.push([0, start - vStep * 0.25]);
    points.push([resolvedDepth, start - vStep * 0.5]);
    points.push([0, start - vStep * 0.75]);
    points.push([0, start - vStep]);
  }

  return `polygon(${points
    .map(([x, y]) => `${x.toFixed(3)}% ${y.toFixed(3)}%`)
    .join(', ')})`;
}

export function Stamp({
  children,
  className = '',
  contentClassName = '',
  horizontalPerforations = 12,
  verticalPerforations = 15,
  perforationDepth = 2.4,
  padding = 12,
  paper = '#ffffff',
  ink = '#0a0a0a',
  style,
}) {
  const clipPath = createStampClipPath({
    depth: perforationDepth,
    horizontalCount: horizontalPerforations,
    verticalCount: verticalPerforations,
  });

  return (
    <div
      className={`stamp ${className}`.trim()}
      style={{
        '--stamp-paper': paper,
        '--stamp-ink': ink,
        '--stamp-padding': toCssLength(padding),
        ...style,
      }}
    >
      <div
        className="stamp__paper"
        style={{
          clipPath,
          WebkitClipPath: clipPath,
        }}
      >
        <div className={`stamp__content ${contentClassName}`.trim()}>{children}</div>
      </div>
    </div>
  );
}
