'use client';

import type { FC, ReactNode } from 'react';
import { useEffect, useMemo, useState } from 'react';
import type { Project } from './data';

const SQRT3 = Math.sqrt(3);

interface HexCell {
  q: number;
  r: number;
  dist: number;
  angle: number;
  project?: Project;
}

interface Axial {
  q: number;
  r: number;
}

const CENTER: Axial = { q: 0, r: 0 };

// Arrow-key directions in axial coords (flat-top layout).
const NAV_DIRS: Record<string, Axial> = {
  ArrowRight: { q: 1, r: 0 },
  ArrowLeft: { q: -1, r: 0 },
  ArrowUp: { q: 0, r: -1 },
  ArrowDown: { q: 0, r: 1 },
};

// A hex grid of `rings` rings holds 3·rings·(rings+1)+1 cells; grow the grid
// until every project fits.
const ringsFor = (count: number): number => {
  let rings = 1;
  while (3 * rings * (rings + 1) + 1 < count) rings += 1;
  return rings;
};

const hexDistance = (q: number, r: number): number =>
  (Math.abs(q) + Math.abs(r) + Math.abs(q + r)) / 2;

const toPixel = (q: number, r: number): { x: number; y: number } => ({
  x: 1.5 * q,
  y: SQRT3 * (r + q / 2),
});

const buildCells = (projects: Project[]): HexCell[] => {
  const rings = ringsFor(projects.length);
  const cells: HexCell[] = [];
  for (let q = -rings; q <= rings; q++) {
    for (let r = -rings; r <= rings; r++) {
      const dist = hexDistance(q, r);
      if (dist > rings) continue;
      const { x, y } = toPixel(q, r);
      cells.push({ q, r, dist, angle: Math.atan2(y, x) });
    }
  }
  cells.sort((a, b) => a.dist - b.dist || a.angle - b.angle);
  return cells.map((c, i) => ({ ...c, project: projects[i] }));
};

const HEX_POINTS = Array.from({ length: 6 }, (_, i) => {
  const a = (Math.PI / 3) * i;
  return `${Math.cos(a).toFixed(4)},${Math.sin(a).toFixed(4)}`;
}).join(' ');

const viewBoxFor = (cells: HexCell[]): string => {
  const xs = cells.map((c) => toPixel(c.q, c.r).x);
  const ys = cells.map((c) => toPixel(c.q, c.r).y);
  const minX = Math.min(...xs) - 2.1;
  const maxX = Math.max(...xs) + 2.1;
  const minY = Math.min(...ys) - SQRT3 / 2 - 0.9;
  const maxY = Math.max(...ys) + SQRT3 / 2 + 0.9;
  return `${minX} ${minY} ${maxX - minX} ${maxY - minY}`;
};

const sameCell = (a: Axial, b: Axial): boolean => a.q === b.q && a.r === b.r;

const cellContent = (
  cell: HexCell,
  selected: boolean,
  onSelect: (cell: HexCell) => void
): ReactNode => {
  const { x, y } = toPixel(cell.q, cell.r);
  const highlighted = selected && !!cell.project;
  const Icon = cell.project?.icon;
  const iconSize = highlighted ? 1.1 : 0.95;
  const zoom = highlighted ? 1.25 : 1;
  const label =
    cell.project && cell.project.title.length > 22
      ? `${cell.project.title.slice(0, 21)}…`
      : (cell.project?.title ?? '');
  const labelWidth = label.length * 0.17;
  const hex = (
    <g
      style={{
        transform: `scale(${zoom})`,
        transformBox: 'fill-box',
        transformOrigin: 'center',
        transition: 'transform 200ms ease-out',
      }}>
      <polygon
        points={HEX_POINTS}
        className={
          cell.project
            ? highlighted
              ? 'fill-primary/20 stroke-primary'
              : 'fill-base-200 stroke-base-content/20 group-hover:fill-primary/15 group-hover:stroke-primary/60 transition'
            : 'stroke-base-content/10 fill-none'
        }
        strokeWidth={highlighted ? 0.045 : 0.02}
      />
      {cell.project && Icon && (
        <>
          <title>{cell.project.title}</title>
          <Icon
            x={-iconSize / 2}
            y={-iconSize / 2}
            size={iconSize}
            className={`transition select-none ${highlighted ? 'fill-primary' : 'fill-base-content/50'}`}
          />
        </>
      )}
      {highlighted && cell.project && (
        <>
          <rect
            x={-labelWidth / 2 - 0.3}
            y={0.92}
            width={labelWidth + 0.6}
            height={0.44}
            rx={0.1}
            className="fill-primary"
          />
          <text
            y={1.22}
            textAnchor="middle"
            className="fill-base-100 select-none"
            style={{ fontSize: '0.3px' }}>
            {label}
          </text>
        </>
      )}
    </g>
  );
  const transform = `translate(${x.toFixed(3)} ${y.toFixed(3)})`;
  return cell.project ? (
    <a
      key={`${cell.q},${cell.r}`}
      href={cell.project.url}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={() => onSelect(cell)}
      className="group cursor-pointer">
      <g transform={transform}>{hex}</g>
    </a>
  ) : (
    <g key={`${cell.q},${cell.r}`} transform={transform}>
      {hex}
    </g>
  );
};

export const ProjectHexGrid: FC<{ projects: Project[] }> = ({ projects }) => {
  const cells = useMemo(() => buildCells(projects), [projects]);
  const [selected, setSelected] = useState<Axial>(CENTER);
  const [prevCells, setPrevCells] = useState(cells);

  if (prevCells !== cells) {
    setPrevCells(cells);
    setSelected(CENTER);
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      const dir = NAV_DIRS[event.key];
      if (dir) {
        event.preventDefault();
        const next = { q: selected.q + dir.q, r: selected.r + dir.r };
        if (cells.some((c) => sameCell(c, next))) setSelected(next);
        return;
      }
      if (event.key === 'Enter') {
        const cell = cells.find((c) => sameCell(c, selected));
        if (cell?.project) {
          event.preventDefault();
          window.open(cell.project.url, '_blank', 'noopener,noreferrer');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cells, selected]);

  const onSelect = (cell: HexCell): void =>
    setSelected({ q: cell.q, r: cell.r });

  return (
    <svg
      viewBox={viewBoxFor(cells)}
      className="mx-auto block h-auto w-full max-w-3xl"
      role="list"
      aria-label="Projects hexagon grid">
      {[...cells]
        .sort(
          (a, b) =>
            Number(sameCell(a, selected)) - Number(sameCell(b, selected))
        )
        .map((cell) => cellContent(cell, sameCell(cell, selected), onSelect))}
    </svg>
  );
};
