// Http Status Code Explorer: JSON exporter - baseline provided by core
import type { ExportEngine } from "@itsjust/core";
import type { HttpExplorerState } from "../types";
import toolConfig from "../tool.config";

const DEF = {
  async render(state: HttpExplorerState) {
    return { data: JSON.stringify(state, null, 2) };
  }
} satisfies ExportEngine<typeof toolConfig, HttpExplorerState>;

export default DEF;
