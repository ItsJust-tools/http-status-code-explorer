// Toolbar actions for the HTTP Status Code Explorer
import React from "react";
import { CopyIcon, ShareIcon, ChevronsUpDown } from "lucide-react";
import type { ToolToolbarActionProps } from "@itsjust/core";
import type { HttpExplorerState } from "../types";
import toolConfig from "../tool.config";

type Props = ToolToolbarActionProps<typeof toolConfig, HttpExplorerState> & {
  onReset: () => void;
  filteredCategories: string[];
  setFilterCategory: (cat: string | null) => void;
  activePresetLabel: string | null;
};

export default function HttpExplorerToolbar(props: Props) {
  const { 
    state, 
    actions, 
    onReset, 
    filteredCategories,
    setFilterCategory,
    activePresetLabel,
  } = props;

  return (
    <>
      <div className="flex items-center justify-between w-full px-3 py-2 gap-2 text-xs" style={{
        backgroundColor: state.darkMode ? "#1e293b" : "#f1f5f9",
      }}>
        <span className="font-semibold" style={{ color: state.darkMode ? "#f1f5f9" : "#111827" }}>
          HTTP Status Code Explorer
        </span>
        <button
          type="button"
          onClick={onReset}
          className="px-3 py-1 rounded-md text-xs"
          style={{
            backgroundColor: state.darkMode ? "#334155" : "#e5e7eb",
            color: state.darkMode ? "#f1f5f9" : "#111827",
          }}
          aria-label="Reset tool"
        >
          Reset
        </button>
      </div>
      <div className="flex items-center justify-between px-3 py-2">
        <button
          type="button"
          onClick={() => actions.share.show()}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-sm"
          style={{
            backgroundColor: state.darkMode ? "#334155" : "#e5e7eb",
            color: state.darkMode ? "#f1f5f9" : "#111827",
          }}
          aria-label="Share explorer state"
        >
          <ShareIcon size={16}/> Share
        </button>
        <button
          type="button"
          onClick={() => actions.copy()}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-sm"
          style={{
            backgroundColor: state.darkMode ? "#334155" : "#e5e7eb",
            color: state.darkMode ? "#f1f5f9" : "#111827",
          }}
          aria-label="Copy state"
        >
          <CopyIcon size={16}/> Copy
        </button>
      </div>
      <div className="px-3 py-2 flex justify-center">
        <button
          type="button"
          onClick={() => actions.openPresets()}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-sm"
          style={{
            backgroundColor: state.darkMode ? "#334155" : "#e5e7eb",
            color: state.darkMode ? "#f1f5f9" : "#111827",
          }}
          aria-label="Select presets"
        >
          <ChevronsUpDown size={16}/> {activePresetLabel ?? "Presets"}
        </button>
      </div>
    </>
  );
}
