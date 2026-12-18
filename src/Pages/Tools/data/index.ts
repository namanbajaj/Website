import { ToolCategory } from 'types/tool';
import { languages } from './languages';
import { frontend } from './frontend';
import { backend } from './backend';
import { database } from './database';
import { tools } from './tools';
import { editors } from './editors';
import { design } from './design';

export const initialToolCategories: ToolCategory[] = [
  { id: 1, name: 'Programming Languages', key: 'languages', data: languages },
  { id: 2, name: 'Frontend Development', key: 'frontend', data: frontend },
  { id: 3, name: 'Backend Development', key: 'backend', data: backend },
  { id: 4, name: 'Database Technologies', key: 'database', data: database },
  { id: 5, name: 'Tools & Platforms', key: 'tools', data: tools },
  { id: 6, name: 'Editors/IDEs', key: 'editors', data: editors },
  { id: 7, name: 'Design & Creative', key: 'design', data: design },
];
