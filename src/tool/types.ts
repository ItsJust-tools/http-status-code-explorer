export interface HttpItem {
  code: number;
  description: string;
  category: string;
  officialName?: string;
}

/** Tool specific state */
export interface HttpExplorerState {
  viewMode: "explorer" | "list";
  selectedCode: number | null;
  filterCategory: string | null;
  customCode: string;
  history: Array<{ selectedCode: number | null; viewMode: "explorer" | "list" }>;
  historyIndex: number;
  darkMode: boolean;
  copyFeedback: boolean;
}
