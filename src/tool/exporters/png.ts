// Http Status Code Explorer: PNG exporter - renders the tool canvas for the selected status code
import type { ExportEngine } from "@itsjust/core";
import type { HttpExplorerState } from "../types";
import toolConfig from "../tool.config";

const DEF = {
  async render(state: HttpExplorerState, toolRef: React.RefObject<HTMLElement>) {
    if (!toolRef.current) {
      throw new Error("Tool canvas ref not available");
    }

    // provide dimensions
    toolRef.current.style.width = "1024px";
    toolRef.current.style.height = "768px";

    return { canvas: toolRef.current };
  },
} satisfies ExportEngine<typeof toolConfig, HttpExplorerState>;

export default DEF;
