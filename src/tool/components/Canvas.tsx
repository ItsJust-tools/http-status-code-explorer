'use client';

import React, { useMemo, useState } from 'react';
import { HTTP_CODES, findCode, filterCodes } from '../types';
import { selectCode } from '../tool-definition';
import type { ToolState } from '../types';

interface CanvasProps {
  state: ToolState;
  onChange: (next: ToolState) => void;
  onSaveHistory?: (text: string) => void;
}

function CopyButton({
  value,
  onClick,
  testid,
}: {
  value: string;
  onClick?: () => void;
  testid?: string;
}) {
  const [copied, setCopied] = React.useState(false);
  const handleCopy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
      onClick?.();
    } catch {
      // clipboard unavailable; ignore
    }
  }, [value, onClick]);
  return (
    <button
      type="button"
      onClick={handleCopy}
      data-testid={testid}
      className="rounded border border-gray-300 px-2 py-1 text-xs hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
      aria-label="Copy value"
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}

export const Canvas: React.FC<CanvasProps> = ({ state, onChange, onSaveHistory }) => {
  const [customCode, setCustomCode] = useState('');
  const [customError, setCustomError] = useState<string | null>(null);
  const visible = useMemo(() => filterCodes(state), [state]);
  const selected = state.selectedCode !== null ? findCode(state.selectedCode) : undefined;

  const handleCustomCode = () => {
    const code = Number(customCode.trim());
    if (!Number.isInteger(code) || code < 100 || code > 599) {
      setCustomError('Enter a status code between 100 and 599.');
      return;
    }
    setCustomError(null);
    onChange(selectCode(state, code));
    onSaveHistory?.(`Viewed HTTP ${code}`);
  };

  return (
    <div className="p-4" data-testid="http-explorer-canvas">
      {/* Custom code lookup */}
      <div className="mb-4">
        <label
          className="block text-xs font-medium text-gray-700 dark:text-gray-300"
          htmlFor="code-input"
        >
          Look up a status code
        </label>
        <div className="mt-1 flex items-center gap-2">
          <input
            id="code-input"
            type="number"
            min={100}
            max={599}
            value={customCode}
            onChange={(e) => {
              setCustomCode(e.target.value);
              setCustomError(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCustomCode();
            }}
            data-testid="input-code"
            placeholder="e.g. 404"
            className="w-32 rounded-md border border-gray-300 bg-white px-3 py-2 font-mono text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          />
          <button
            type="button"
            onClick={handleCustomCode}
            data-testid="btn-lookup"
            className="rounded-md bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-600"
          >
            Look Up
          </button>
        </div>
        {customError ? (
          <p
            className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
            data-testid="code-error"
            role="alert"
          >
            {customError}
          </p>
        ) : null}
      </div>

      {/* Selected code details */}
      {selected ? (
        <div
          className="mb-4 rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950"
          data-testid="selected-card"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="font-mono text-lg font-bold text-blue-700 dark:text-blue-300"
                  data-testid="selected-code"
                >
                  {selected.code}
                </span>
                <span
                  className="text-sm font-semibold text-gray-900 dark:text-gray-100"
                  data-testid="selected-name"
                >
                  {selected.officialName}
                </span>
              </div>
              <p
                className="mt-1 text-sm text-gray-700 dark:text-gray-300"
                data-testid="selected-description"
              >
                {selected.description}
              </p>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{selected.category}</p>
            </div>
            <CopyButton
              value={`${selected.code} ${selected.officialName} — ${selected.description}`}
              testid="btn-copy-selected"
            />
          </div>
          {state.selectedCode !== null &&
          !HTTP_CODES.some((it) => it.code === state.selectedCode) ? (
            <p
              className="mt-2 text-xs text-amber-600 dark:text-amber-400"
              data-testid="custom-code-note"
            >
              Non-standard code — no details on file.
            </p>
          ) : null}
        </div>
      ) : null}

      {/* Code list */}
      <div data-testid="codes-list">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">
            Status Codes ({visible.length})
          </h3>
        </div>
        {visible.length === 0 ? (
          <p className="text-xs text-gray-500 dark:text-gray-400 py-8 text-center">
            No status codes match your filters.
          </p>
        ) : (
          <ul className="max-h-[480px] overflow-y-auto">
            {visible.map((item) => {
              const active = state.selectedCode === item.code;
              return (
                <li key={item.code}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(selectCode(state, item.code));
                      onSaveHistory?.(`Viewed HTTP ${item.code}`);
                    }}
                    data-testid={`code-row-${item.code}`}
                    className={`mb-1 flex w-full items-center justify-between gap-3 rounded-md border p-2 text-left transition-colors ${
                      active
                        ? 'border-blue-400 bg-blue-50 dark:border-blue-600 dark:bg-blue-950'
                        : 'border-gray-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800'
                    }`}
                  >
                    <span className="font-mono text-sm font-semibold text-blue-600 dark:text-blue-400">
                      {item.code}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm text-gray-900 dark:text-gray-100">
                      {item.officialName}
                    </span>
                    <span className="hidden text-xs text-gray-500 sm:inline dark:text-gray-400">
                      {item.category}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Canvas;
