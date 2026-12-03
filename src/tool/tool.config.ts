import type { ToolConfig } from '@itsjust/core';

export const toolConfig: ToolConfig = {
  id: 'http-status-code-explorer',
  name: 'HTTP Status Code Explorer',
  description:
    'Explore HTTP status codes interactively. View code categories, official descriptions, and example responses. Copy or export your exploration.',
  version: '1.0.0',
  exportFormats: ['png', 'jpeg', 'webp', 'pdf'],
  features: {
    export: true,
    autoSave: true,
    undoRedo: true,
    sidebar: true,
    statusBar: true,
    darkMode: true,
  },
  theme: {
    accent: '#3b82f6',
    accentHover: '#2563eb',
    accentSubtle: 'rgba(59, 130, 246, 0.08)',
    brand: 'HTTP Status Code Explorer',
    icon: '🌐',
  },
};

export default toolConfig;
