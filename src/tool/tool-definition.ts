import type { 
  ToolDefinition, 
  ExportFormat, 
  DeserializeResult, 
  ImportResult,
} from "@itsjust/core";
import type toolConfig from "./tool.config";
import type { HttpExplorerState } from "./types";

const DEF: ToolDefinition<typeof toolConfig, HttpExplorerState> = {
  id: toolConfig.id,

  defaultState(): HttpExplorerState {
    return {
      viewMode: "explorer",
      selectedCode: null,
      filterCategory: null,
      customCode: "",
      history: [],
      historyIndex: -1,
      darkMode: true,
      copyFeedback: false,
    };
  },

  serialize(state: HttpExplorerState) {
    return state;
  },

  deserialize(payload: unknown): DeserializeResult<HttpExplorerState> {
    if (!payload || typeof payload !== "object") {
      // safe fallback
      return { success: true, data: DEF.defaultState() };
    }
    const p = payload as Partial<HttpExplorerState>;
    // normalize
    const normalized: HttpExplorerState = {
      ...DEF.defaultState(),
      ...(p ?? {}),
      // guard defaults for fields
      viewMode: p.viewMode && ["explorer","list"].includes(p.viewMode) ? p.viewMode : "explorer",
      selectedCode: Number(p.selectedCode) || null,
      filterCategory: p.filterCategory != null ? String(p.filterCategory) : null,
      customCode: (p.customCode != null && String(p.customCode)) || "",
      darkMode: p.darkMode != null ? Boolean(p.darkMode) : true,
      copyFeedback: false,
    };
    // Keep history array type-safe
    if (Array.isArray(p.history)) {
      normalized.history = [];
      for (const h of p.history) {
        if (h && typeof h === "object" && "selectedCode" in h && "viewMode" in h) {
          normalized.history.push({
            selectedCode: typeof h.selectedCode === "number" ? Number(h.selectedCode) : null,
            viewMode: ["explorer","list"].includes(h.viewMode) ? h.viewMode : "explorer",
          });
        }
      }
    } else {
      normalized.history = [];
    }
    normalized.historyIndex = Math.max(-1, Math.min(normalized.history.length, (p.historyIndex != null && Number(p.historyIndex)) ?? -1));
    return { success: true, data: normalized };
  },

  exporters: [
    { format: "json", loader: () => import("./exporters/json") },
    { format: "png", loader: () => import("./exporters/png") },
    { format: "webp", loader: () => import("./exporters/webp") },
  ],
};

export default DEF;
