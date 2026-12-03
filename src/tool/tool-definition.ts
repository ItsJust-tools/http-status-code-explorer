import type { DeserializeResult, Tool } from '@itsjust/core';
import toolConfig from './tool.config';
import {
  CATEGORIES,
  DEFAULT_STATE,
  MAX_RECENT,
  findCode,
  filterCodes,
  isValidCode,
  withRecent,
  type HttpItem,
  type ToolState,
} from './types';

/** Serialize tool state into a compact JSON string for share/import. */
export function serializeState(state: ToolState): string {
  return JSON.stringify({
    selectedCode: state.selectedCode,
    filterCategory: state.filterCategory,
    query: state.query,
    recent: state.recent,
  });
}

/** Validate and recover tool state from an arbitrary payload. */
export function deserializeState(data: unknown): DeserializeResult<ToolState> {
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    return {
      success: false,
      error: 'Invalid data format: expected HTTP status code explorer state object',
    };
  }
  const v = data as Record<string, unknown>;
  const state: ToolState = {
    selectedCode: isValidCode(v.selectedCode as number) ? (v.selectedCode as number) : null,
    filterCategory:
      typeof v.filterCategory === 'string' && CATEGORIES.includes(v.filterCategory)
        ? v.filterCategory
        : null,
    query: typeof v.query === 'string' ? v.query : DEFAULT_STATE.query,
    recent: Array.isArray(v.recent)
      ? (v.recent as unknown[])
          .filter((code): code is number => isValidCode(code as number))
          .slice(0, MAX_RECENT)
      : DEFAULT_STATE.recent,
  };
  return { success: true, data: state };
}

/** True when a serialized string round-trips back to the same state. */
export function roundTrips(state: ToolState): boolean {
  try {
    const restored = deserializeState(JSON.parse(serializeState(state)));
    return restored.success && JSON.stringify(restored.data) === JSON.stringify(state);
  } catch {
    return false;
  }
}

/** Select a status code and record it in the recent list. */
export function selectCode(state: ToolState, code: number): ToolState {
  if (!isValidCode(code)) return state;
  return withRecent({ ...state, selectedCode: code }, code);
}

/** Clear the selected code. */
export function clearSelection(state: ToolState): ToolState {
  return { ...state, selectedCode: null };
}

/** Set or clear the category filter. */
export function setCategory(state: ToolState, category: string | null): ToolState {
  return { ...state, filterCategory: category && CATEGORIES.includes(category) ? category : null };
}

/** Set the free text search query. */
export function setQuery(state: ToolState, query: string): ToolState {
  return { ...state, query };
}

/** Reset the tool to its default state. */
export function resetState(): ToolState {
  return { ...DEFAULT_STATE };
}

/** Build a plain text summary of the selected code for copy/export. */
export function summaryText(state: ToolState): string {
  if (state.selectedCode === null) return 'No status code selected.';
  const item: HttpItem | undefined = findCode(state.selectedCode);
  if (!item) return `HTTP ${state.selectedCode}`;
  return `${item.code} ${item.officialName}\n${item.description}\nCategory: ${item.category}`;
}

/** Count of codes matching the current filter/query. */
export function visibleCount(state: ToolState): number {
  return filterCodes(state).length;
}

export {
  CATEGORIES,
  findCode,
  filterCodes,
  isValidCode,
  withRecent,
  DEFAULT_STATE,
  MAX_RECENT,
} from './types';
export type { HttpItem, ToolState } from './types';

export const httpExplorerTool: Tool<ToolState> = {
  id: toolConfig.id,
  name: toolConfig.name,
  version: toolConfig.version,
  config: toolConfig,
  initialState: { ...DEFAULT_STATE },
  serialize: serializeState,
  deserialize: deserializeState,
  exporters: [
    { format: 'png', loader: () => import('./exporters/png') },
    { format: 'jpeg', loader: () => import('./exporters/jpeg') },
    { format: 'webp', loader: () => import('./exporters/webp') },
    { format: 'pdf', loader: () => import('./exporters/pdf') },
  ],
};

export default httpExplorerTool;
