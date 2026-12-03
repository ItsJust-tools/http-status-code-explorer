'use client';

import React from 'react';
import { CATEGORIES, HTTP_CODES, findCode, filterCodes } from '../types';
import type { ToolState } from '../types';

interface SidebarProps {
  state: ToolState;
  onChange: (next: ToolState) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ state, onChange }) => {
  const visible = filterCodes(state);

  return (
    <div
      className="h-full space-y-6 overflow-y-auto p-4 text-sm"
      data-testid="http-explorer-sidebar"
    >
      {/* Search */}
      <div>
        <h3 className="mb-2 font-medium text-gray-900 dark:text-gray-100">Search</h3>
        <input
          type="search"
          value={state.query}
          onChange={(e) => onChange({ ...state, query: e.target.value })}
          data-testid="input-search"
          placeholder="code or description…"
          aria-label="Search status codes"
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
        />
      </div>

      {/* Statistics */}
      <div>
        <h3 className="mb-2 font-medium text-gray-900 dark:text-gray-100">Statistics</h3>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-300">Total codes:</span>
            <span className="font-mono font-semibold text-gray-900 dark:text-gray-100">
              {HTTP_CODES.length}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-300">Visible:</span>
            <span className="font-mono font-semibold text-gray-900 dark:text-gray-100">
              {visible.length}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-300">Recently viewed:</span>
            <span className="font-mono font-semibold text-gray-900 dark:text-gray-100">
              {state.recent.length}
            </span>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="mb-2 font-medium text-gray-900 dark:text-gray-100">Categories</h3>
        <ul className="space-y-1 text-xs">
          {CATEGORIES.map((category) => {
            const active = state.filterCategory === category;
            return (
              <li key={category}>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...state,
                      filterCategory: active ? null : category,
                    })
                  }
                  data-testid={`category-${category.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`}
                  aria-pressed={active}
                  className={`flex w-full items-center justify-between rounded-md border p-2 transition-colors ${
                    active
                      ? 'border-blue-400 bg-blue-50 dark:border-blue-600 dark:bg-blue-950'
                      : 'border-gray-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800'
                  }`}
                >
                  <span className="font-medium text-gray-900 dark:text-gray-100">{category}</span>
                  <span className="font-mono text-gray-500 dark:text-gray-400">
                    {HTTP_CODES.filter((item) => item.category === category).length}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Recently viewed */}
      {state.recent.length > 0 ? (
        <div>
          <h3 className="mb-2 font-medium text-gray-900 dark:text-gray-100">Recently Viewed</h3>
          <ul className="space-y-1 text-xs">
            {state.recent.slice(0, 10).map((code) => {
              const item = findCode(code);
              return (
                <li key={code}>
                  <button
                    type="button"
                    onClick={() => onChange({ ...state, selectedCode: code })}
                    data-testid={`recent-${code}`}
                    className="flex w-full items-center justify-between rounded border border-gray-200 p-2 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800"
                  >
                    <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">
                      {code}
                    </span>
                    <span className="truncate pl-2 text-gray-600 dark:text-gray-300">
                      {item ? item.officialName : 'unknown code'}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      {/* Tips */}
      <div>
        <h3 className="mb-2 font-medium text-gray-900 dark:text-gray-100">Tips</h3>
        <ul className="space-y-1 text-xs text-gray-600 dark:text-gray-300">
          <li>Click any code in the canvas to see its details.</li>
          <li>Use the quick filters in the toolbar to jump to a category.</li>
          <li>Your selection and recent codes persist in localStorage.</li>
          <li>Copy the details of a code for your API documentation.</li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
