'use client';

import React from 'react';
import { CATEGORIES, HTTP_CODES, filterCodes } from '../types';
import type { ToolState } from '../types';

interface ToolbarProps {
  state: ToolState;
  onChange: (next: ToolState) => void;
  onClear: () => void;
  onCopy?: () => void;
  onReset?: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({ state, onChange, onClear, onCopy, onReset }) => {
  const visible = filterCodes(state).length;
  const update = (patch: Partial<ToolState>) => onChange({ ...state, ...patch });

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-center gap-2" role="group" aria-label="Toolbar buttons">
        <button
          type="button"
          onClick={onClear}
          data-testid="btn-clear"
          className="rounded-md bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
        >
          Clear Filters
        </button>
        {onCopy && state.selectedCode !== null ? (
          <button
            type="button"
            onClick={onCopy}
            data-testid="btn-copy-result"
            className="rounded-md bg-blue-500 px-4 py-1.5 text-xs font-medium text-white hover:bg-blue-600"
          >
            Copy Details
          </button>
        ) : null}
        {onReset ? (
          <button
            type="button"
            onClick={onReset}
            data-testid="btn-reset"
            className="rounded-md bg-red-100 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-200 dark:bg-red-900 dark:text-red-300 dark:hover:bg-red-800"
          >
            Reset
          </button>
        ) : null}
      </div>
      <div className="flex items-center gap-1" role="group" aria-label="Category quick filters">
        {CATEGORIES.map((category) => {
          const active = state.filterCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => update({ filterCategory: active ? null : category })}
              data-testid={`btn-category-${category.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`}
              aria-pressed={active}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
      <span
        className="hidden font-mono text-xs text-gray-500 sm:block dark:text-gray-400"
        data-testid="toolbar-stats"
      >
        {visible} of {HTTP_CODES.length} codes · {state.recent.length} recent
      </span>
    </div>
  );
};

export default Toolbar;
