import React from "react";
import ToolShell from "@itsjust/core/components/ToolShell";
import useToolState from "@itsjust/core/hooks/useToolState";
import useExport from "@itsjust/core/hooks/useExport";
import useImport from "@itsjust/core/hooks/useImport";
import useShare from "@itsjust/core/hooks/useShare";
import HttpExplorerCanvas from "../../tool/components/HttpExplorerCanvas";
import HttpExplorerToolbar from "../../tool/components/HttpExplorerToolbar";
import toolConfig from "../../tool/tool.config";
import toolDef from "../../tool/tool-definition";

const categories = Array.from(new Set(toolDef.DEF.defaultState().history.map(h => h.selectedCode ?? 0)));

// Show a synthesized preset label that reflects the filtered view the user is seeing now
function useActivePresetLabel(state: any) {
  return React.useMemo(() => {
    if (!state) return null;
    if (state.filterCategory === "0") {
      const code = Number(state.filterCategory);
      const item = toolDef.DEF.defaultState().history.find(h => h.selectedCode === code);
      if (item) return `Viewing ${code}`;
    }
    return null;
  }, [state?.filterCategory, state?.selectedCode]);
}

export default function ToolClient({ initialState }: { initialState?: unknown }) {
  const state = useToolState(toolDef.DEF, toolDef.DEF.defaultState(), initialState);
  const exportApi = useExport(state.ref, toolConfig, toolDef.DEF.serialize);
  const importApi = useImport({
    acceptedFormats: ["json", "itsjust-tool"],
    maxFileSize: 1024 * 1024,
    onImport: (res) => {
      if (res.success) {
        // Apply imported state
        state.reset(res.data);
      }
    },
  });
  const shareApi = useShare({
    toolId: toolConfig.id,
    serialize: () => toolDef.DEF.serialize(state.state),
  });

  const activePresetLabel = useActivePresetLabel(state.state);

  const categoriesList = React.useMemo(() => [
    ...new Set(toolDef.DEF.defaultState().history.map(it => it.category).filter(Boolean))
  ], []);

  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "c") {
        state.actions.copy();
        e.preventDefault();
      }
      if (e.ctrlKey && e.key === "r") {
        state.reset();
        e.preventDefault();
      }
      if (e.ctrlKey && e.key === "d") {
        state.patch({ darkMode: !(state.state.darkMode) });
        e.preventDefault();
      }
      if (e.ctrlKey && (e.shiftKey && e.key === "P")) {
        exportApi.exportTo("png");
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [state, exportApi]);

  return (
    <ToolShell
      config={toolConfig}
      state={state}
      exportApi={exportApi}
      importApi={importApi}
      shareApi={shareApi}
      actions={state.actions}
      toolbar={(props) => (
        <HttpExplorerToolbar
          {...props}
          onReset={state.reset}
          filteredCategories={categoriesList}
          setFilterCategory={(cat) => state.patch({ filterCategory: cat })}
          activePresetLabel={activePresetLabel}
        />
      )}
      canvas={() => (
        <HttpExplorerCanvas
          selectedCode={state.state.selectedCode}
          filterCategory={state.state.filterCategory}
          setSelectedCode={(code) => state.patch({ selectedCode: code })}
          darkMode={state.state.darkMode}
        />
      )}
    />
  );
}
