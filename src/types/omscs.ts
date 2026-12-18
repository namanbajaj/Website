import { ReactElement } from 'react';

export interface CourseTechModel {
  tech: string;
  icon: ReactElement;
}

export interface CourseProjectModel {
  title: string;
  image: string;
  text: string[];
}

export interface CourseModel {
  id: number;
  className: string;
  techs: CourseTechModel[];
  projects: CourseProjectModel[];
}
