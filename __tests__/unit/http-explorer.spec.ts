/**
 * @vitest-environment happy-dom
 */
import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import useToolState from "@itsjust/core/hooks/useToolState";
import toolDef from "../../src/tool/tool-definition";

describe("Http Status Code Explorer unit tests", () => {
  beforeEach(() => {
    // Reset before each test
    localStorage.clear();
  });

  it("should initialize with default state", () => {
    const { result } = renderHook(() => useToolState(toolDef.DEF, toolDef.DEF.defaultState()));
    expect(result.current.state).toMatchObject({
      viewMode: "explorer",
      selectedCode: null,
      filterCategory: null,
      customCode: "",
      darkMode: true,
      copyFeedback: false,
    });
  });

  it("should handle state updates via patch", () => {
    const { result } = renderHook(() => useToolState(toolDef.DEF, toolDef.DEF.defaultState()));
    act(() => {
      result.current.patch({ selectedCode: 200, filterCategory: "2xx Success" });
    });
    expect(result.current.state.selectedCode).toBe(200);
    expect(result.current.state.filterCategory).toBe("2xx Success");
  });

  it("should serialize and deserialize correctly", () => {
    const initial = toolDef.DEF.defaultState();
    const ser = toolDef.DEF.serialize(initial);

    const desRes = toolDef.DEF.deserialize(ser);
    expect(desRes.success).toBe(true);
    const ds = desRes.data;
    expect(ds.selectedCode).toBe(initial.selectedCode);
    expect(ds.filterCategory).toBe(initial.filterCategory);

    // test custom payloads
    const bad = toolDef.DEF.deserialize(null);
    expect(bad.success).toBe(true);
  });

  it("should record history and support undo/redo", () => {
    const { result } = renderHook(() => useToolState(toolDef.DEF, toolDef.DEF.defaultState()));
    act(() => { result.current.patch({ selectedCode: 404 }); });
    act(() => { result.current.patch({ selectedCode: 500 }); });

    expect(result.current.state.history.length).toBe(2);
    expect(result.current.state.historyIndex).toBe(1);

    act(() => { result.current.undo(); });
    expect(result.current.state.selectedCode).toBe(404);
    expect(result.current.state.historyIndex).toBe(0);

    act(() => { result.current.redo(); });
    expect(result.current.state.selectedCode).toBe(500);
    expect(result.current.state.historyIndex).toBe(1);
  });

  it("should reset to initial state", () => {
    const { result } = renderHook(() => useToolState(toolDef.DEF, toolDef.DEF.defaultState()));
    act(() => { result.current.patch({ selectedCode: 418 }); });
    act(() => { result.current.reset(); });
    expect(result.current.state.selectedCode).toBe(null);
  });
});
