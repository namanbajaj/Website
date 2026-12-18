import React from 'react';
import {
  SiUnrealengine,
  SiUnity,
  SiVisualstudio,
  SiVisualstudiocode,
  SiCplusplus,
  SiCsharp,
} from 'react-icons/si';
import Icons from 'components/Icons';

export interface GameLanguageModel {
  id: number;
  icon: React.JSX.Element;
  technology: string;
}

const ICON_SIZE = 150;

export const gameLanguagesData: GameLanguageModel[] = [
  { id: 1, icon: <SiUnity size={ICON_SIZE} />, technology: 'Unity' },
  { id: 2, icon: <SiUnrealengine size={ICON_SIZE} />, technology: 'Unreal' },
  { id: 3, icon: <Icons name="raylib" size={ICON_SIZE} />, technology: 'raylib' },
  { id: 4, icon: <SiVisualstudio size={ICON_SIZE} />, technology: 'Visual Studio' },
  { id: 5, icon: <SiVisualstudiocode size={ICON_SIZE} />, technology: 'VSCode' },
  { id: 6, icon: <SiCplusplus size={ICON_SIZE} />, technology: 'C++' },
  { id: 7, icon: <SiCsharp size={ICON_SIZE} />, technology: 'C#' },
];
