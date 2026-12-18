import React from 'react';
import { SiNodedotjs, SiSpringboot, SiFlask, SiFastapi, SiDeno } from 'react-icons/si'
import { TOOL_ICON_SIZE as iconSize, ToolItem } from 'types/tool';

export const backend: ToolItem[] = [
  {
    id: 1,
    icon: <SiNodedotjs size={iconSize} />,
    technology: 'Node.js',
    experience: 'Intermediate',
    isNotable: true
  },
  {
    id: 2,
    icon: <SiFlask size={iconSize} />,
    technology: 'Flask',
    experience: 'Intermediate',
    isNotable: true
  },
  {
    id: 3,
    icon: <SiFastapi size={iconSize} />,
    technology: 'FastAPI',
    experience: 'Beginner',
    isNotable: true
  },
  {
    id: 4,
    icon: <SiSpringboot size={iconSize} />,
    technology: 'Springboot',
    experience: 'Intermediate',
    isNotable: true
  },
  {
    id: 5,
    icon: <SiDeno size={iconSize} />,
    technology: 'Deno',
    experience: 'Beginner',
    isNotable: true
  }
]