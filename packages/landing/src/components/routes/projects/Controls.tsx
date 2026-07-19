'use client';

import type { FC } from 'react';
import {
  PiFolderOpen,
  PiHexagon,
  PiList,
  PiSquaresFour,
  PiTextT,
} from 'react-icons/pi';
import type { ProjectSection } from './data';
import { PROJECT_SECTIONS } from './data';
import { SECTION_ICONS } from './ProjectCard';

export type SectionFilter = 'All' | ProjectSection;
export type ViewMode = 'minimal' | 'list' | 'gallery' | 'hex';

export const FILTERS: SectionFilter[] = ['All', ...PROJECT_SECTIONS];

export const FilterTabs: FC<{
  value: SectionFilter;
  counts: Record<SectionFilter, number>;
  onChange: (section: SectionFilter) => void;
}> = ({ value, counts, onChange }) => (
  <div role="tablist" className="tabs flex w-full flex-wrap justify-center">
    {FILTERS.map((filter) => {
      const Icon = filter === 'All' ? PiFolderOpen : SECTION_ICONS[filter];
      return (
        <button
          key={filter}
          type="button"
          role="tab"
          aria-selected={value === filter}
          className={`tab gap-1.5 ${value === filter ? 'tab-active' : ''}`}
          onClick={() => onChange(filter)}>
          <Icon className="h-3.5 w-3.5" />
          {filter} ({counts[filter]})
        </button>
      );
    })}
  </div>
);

export const ViewToggle: FC<{
  value: ViewMode;
  onChange: (view: ViewMode) => void;
}> = ({ value, onChange }) => (
  <div
    className="join border-base-content/15 border"
    role="group"
    aria-label="View mode">
    {(
      [
        { mode: 'minimal', label: 'Minimal view', Icon: PiTextT },
        { mode: 'list', label: 'List view', Icon: PiList },
        { mode: 'gallery', label: 'Gallery view', Icon: PiSquaresFour },
        { mode: 'hex', label: 'Hexagon view', Icon: PiHexagon },
      ] as const
    ).map(({ mode, label, Icon }) => (
      <button
        key={mode}
        type="button"
        aria-label={label}
        aria-pressed={value === mode}
        className={`btn btn-sm join-item ${value === mode ? 'btn-primary' : 'btn-ghost'}`}
        onClick={() => onChange(mode)}>
        <Icon className="h-4 w-4" />
      </button>
    ))}
  </div>
);
