import React from 'react';
import { BsCodeSquare, BsTools } from 'react-icons/bs';
import { FaGraduationCap, FaSchool } from 'react-icons/fa6';
import { FiHome } from 'react-icons/fi';
import { IoGameController } from 'react-icons/io5';

export interface NavItem {
  link: string;
  text: string;
  icon: React.JSX.Element;
}

export const headerNavItems: NavItem[] = [
  { link: '/', text: 'Home', icon: <FiHome /> },
  { link: '/projects', text: 'Personal Projects', icon: <BsTools /> },
  { link: '/tools', text: 'Technologies & Tools', icon: <BsCodeSquare /> },
  { link: '/ruprojects', text: 'RUCS Projects', icon: <FaSchool /> },
  { link: '/omscs', text: 'OMSCS Journey', icon: <FaGraduationCap /> },
  { link: '/games', text: 'Games', icon: <IoGameController /> },
];
