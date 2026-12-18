import { ReactElement } from 'react';

export interface ToolItem {
  id: number;
  icon: ReactElement;
  technology: string;
  experience: string;
  isNotable: boolean;
  info?: string[];
}

export type ToolCategoryKey =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'database'
  | 'tools'
  | 'editors'
  | 'design';

export interface ToolCategory {
  id: number;
  name: string;
  key: ToolCategoryKey;
  data: ToolItem[];
}

export const TOOL_ICON_SIZE = 35;
