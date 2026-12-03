import type { ToolConfig } from "@itsjust/core";

const toolConfig: ToolConfig = {
  id: "http-status-code-explorer",
  name: "HTTP Status Code Explorer",
  description: "Explore HTTP status codes interactively. View code categories, official descriptions, and example responses. Copy or export your exploration.",
  version: "1.0.0",
  category: "Utility",
  keywords: ["HTTP", "Status", "Codes", "REST", "API"],
  features: {
    jsonShare: true,
    exports: ["json", "png", "webp"],
    search: false,
    presets: true,
  },
  presetItems: [
    {
      label: "Common SUCCESS (2xx)",
      filters: { status: "2" },
    },
    {
      label: "Redirects (3xx)",
      filters: { status: "3" },
    },
    {
      label: "Client Errors (4xx)",
      filters: { status: "4" },
    },
    {
      label: "Server Errors (5xx)",
      filters: { status: "5" },
    },
  ],
  toolbarActions: [
    "reset",
    "copy",
    "share",
    "presets",
    "export",
  ],
  keyboardShortcuts: {
    openPresets: "\\",
    toggleDark: "Ctrl+D",
    resetTool: "Ctrl+R",
    copyState: "Ctrl+C",
    exportPng: "Ctrl+Shift+P",
  },
  exportFormats: ["json", "png", "webp"],
  theme: "slate",
  styleOverrides: {
    canvasBg: "bg-background",
    actionCardBg: "bg-card",
    textMuted: "text-muted-foreground",
  },
};

export default toolConfig;
