import { describe, it, expect } from 'vitest';
import {
  httpExplorerTool,
  serializeState,
  deserializeState,
  roundTrips,
  selectCode,
  clearSelection,
  setCategory,
  setQuery,
  resetState,
  summaryText,
  visibleCount,
} from '../../src/tool/tool-definition';
import {
  CATEGORIES,
  DEFAULT_STATE,
  HTTP_CODES,
  findCode,
  filterCodes,
  isValidCode,
  withRecent,
  type ToolState,
} from '../../src/tool/types';

describe('http status code explorer tool definition', () => {
  it('initializes with default state', () => {
    expect(httpExplorerTool.initialState).toEqual({
      selectedCode: null,
      filterCategory: null,
      query: '',
      recent: [],
    });
    expect(httpExplorerTool.name).toBe('HTTP Status Code Explorer');
    expect(httpExplorerTool.version).toBe('1.0.0');
    expect(httpExplorerTool.exporters).toHaveLength(4);
  });

  it('serializes and deserializes state correctly', () => {
    const initial: ToolState = {
      selectedCode: 404,
      filterCategory: '4xx Client Error',
      query: 'not found',
      recent: [404, 500],
    };
    const ser = serializeState(initial);
    const desRes = deserializeState(JSON.parse(ser));
    expect(desRes.success).toBe(true);
    if (desRes.success) {
      expect(desRes.data).toEqual(initial);
    }
    expect(roundTrips(initial)).toBe(true);
  });

  it('deserializes unknown payloads safely', () => {
    const bad = deserializeState(null);
    expect(bad.success).toBe(false);

    const array = deserializeState([1, 2, 3]);
    expect(array.success).toBe(false);

    const recovered = deserializeState({
      selectedCode: '404',
      filterCategory: 'not a category',
      query: 42,
      recent: [301, 'nope', 599, 600],
    });
    expect(recovered.success).toBe(true);
    if (recovered.success) {
      expect(recovered.data.selectedCode).toBe(null);
      expect(recovered.data.filterCategory).toBe(null);
      expect(recovered.data.query).toBe('');
      expect(recovered.data.recent).toEqual([301, 599]);
    }
  });

  it('selects valid codes and records recent', () => {
    const next = selectCode(DEFAULT_STATE, 404);
    expect(next.selectedCode).toBe(404);
    expect(next.recent).toEqual([404]);

    // invalid codes are ignored
    const noop = selectCode(DEFAULT_STATE, 99);
    expect(noop).toEqual(DEFAULT_STATE);
    expect(selectCode(DEFAULT_STATE, 600).selectedCode).toBe(null);
    expect(selectCode(DEFAULT_STATE, 100.5).selectedCode).toBe(null);
  });

  it('caps the recent list at MAX_RECENT and dedupes', () => {
    const many: ToolState = {
      ...DEFAULT_STATE,
      recent: Array.from({ length: 30 }, (_, i) => 100 + i),
    };
    const next = withRecent(many, 500);
    expect(next.recent).toHaveLength(20);
    expect(next.recent[0]).toBe(500);

    const deduped = withRecent({ ...DEFAULT_STATE, recent: [301, 302, 301] }, 301);
    expect(deduped.recent).toEqual([301, 302]);
  });

  it('clears selection and resets state', () => {
    const cleared = clearSelection({ ...DEFAULT_STATE, selectedCode: 200, recent: [200] });
    expect(cleared.selectedCode).toBe(null);
    expect(cleared.recent).toEqual([200]);

    expect(resetState()).toEqual(DEFAULT_STATE);
  });

  it('applies category and query filters', () => {
    const all = setCategory(DEFAULT_STATE, '4xx Client Error');
    expect(all.filterCategory).toBe('4xx Client Error');

    // unknown categories fall back to null
    const unknown = setCategory(DEFAULT_STATE, '9xx Nope');
    expect(unknown.filterCategory).toBe(null);

    const withQuery = setQuery(DEFAULT_STATE, 'gateway');
    const visible = filterCodes(withQuery);
    expect(visible.length).toBeGreaterThan(0);
    expect(visible.every((item) => item.description.toLowerCase().includes('gateway'))).toBe(true);
  });

  it('exposes a complete and ordered code table', () => {
    expect(HTTP_CODES.length).toBeGreaterThanOrEqual(60);
    for (let i = 1; i < HTTP_CODES.length; i++) {
      const prev = HTTP_CODES[i - 1];
      const curr = HTTP_CODES[i];
      if (!prev || !curr) continue;
      expect(curr.code).toBeGreaterThan(prev.code);
    }
    expect(CATEGORIES).toEqual([
      '1xx Informational',
      '2xx Success',
      '3xx Redirection',
      '4xx Client Error',
      '5xx Server Error',
    ]);
    expect(findCode(404)?.officialName).toBe('Not Found');
    expect(findCode(999)).toBeUndefined();
  });

  it('validates codes and counts visible codes', () => {
    expect(isValidCode(100)).toBe(true);
    expect(isValidCode(599)).toBe(true);
    expect(isValidCode(99)).toBe(false);
    expect(isValidCode(600)).toBe(false);
    expect(isValidCode(404.5)).toBe(false);
    expect(visibleCount(DEFAULT_STATE)).toBe(HTTP_CODES.length);
  });

  it('builds summaries for selected codes', () => {
    expect(summaryText(DEFAULT_STATE)).toBe('No status code selected.');
    const selected: ToolState = { ...DEFAULT_STATE, selectedCode: 200 };
    const text = summaryText(selected);
    expect(text).toContain('200 OK');
    expect(text).toContain('2xx Success');

    // non-standard code (not in the table) still names the code
    const custom: ToolState = { ...DEFAULT_STATE, selectedCode: 599 };
    expect(summaryText(custom)).toBe('HTTP 599');
  });
});
