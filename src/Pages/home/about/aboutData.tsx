import React, { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { IoIosSchool } from 'react-icons/io';
import { AiFillCode } from 'react-icons/ai';
import { CgHomeScreen } from 'react-icons/cg';
import { FaUserGraduate } from 'react-icons/fa6';

export interface AboutCardModel {
  key: number;
  title: string;
  logo: ReactElement;
  info: (string | ReactElement)[];
}

export interface CurrentDevelopmentItem {
  key: number;
  mainBullet: string;
  subBullets?: (string | React.JSX.Element)[];
}

const ICON_SIZE = 125;

export const bioParagraphs: string[] = [
  `Hi! I'm an Infrastructure Engineer at Prudential Financial, working on features for our cloud environment and our cloud team. I graduated from Rutgers University - New Brunswick with a major in Computer Science (BS) and Mathematics (Summa Cum Laude) and am currently enrolled in Georgia Tech's OMSCS program.`,
  `I've worked with a variety of technologies through hobby projects and undergraduate courses and am continously learning new frameworks, technologies, languages, and Computer Science topics and applying them through personal projects.`,
];

export const currentDevelopmentItems: CurrentDevelopmentItem[] = [
  {
    key: 6,
    mainBullet: 'Taking CS 6200: Introduction to Operating Systems in the Fall semester',
  },
  {
    key: 5,
    mainBullet: 'Attempting to achieve AWS Developer Associate (DVA-C02) Certification',
  },
  {
    key: 7,
    mainBullet: 'Learning Azure fundamentals to apply at my job as an Infrastructure Engineer',
  },
];

export const aboutCardsData: AboutCardModel[] = [
  {
    key: 4,
    title: 'Graduate Education',
    logo: <FaUserGraduate size={ICON_SIZE} />,
    info: [
      "Currently enrolled in Georgia Tech's OMSCS program",
      'Specialization in Computing Systems',
      <div>
        For details on full journey, click here: <Link to="/OMSCS">OMSCS</Link>
      </div>,
    ],
  },
  {
    key: 1,
    title: 'Undergraduate Education',
    logo: <IoIosSchool size={ICON_SIZE} />,
    info: [
      'Rutgers University - New Brunswick',
      'GPA: 3.86/4.00',
      'BS in Computer Science (Honors) & Mathematics',
      'Summa Cum Laude',
    ],
  },
  {
    key: 2,
    title: 'Software Developer',
    logo: <AiFillCode size={ICON_SIZE} />,
    info: [
      'Infrastructure Engineer at Prudential',
      'Completing projects as part of courses at Georgia Tech',
      'Working on hobby projects',
    ],
  },
  {
    key: 3,
    title: '20+ Projects',
    logo: <CgHomeScreen size={ICON_SIZE} />,
    info: [
      'Frontend, Backend, & Full Stack projects',
      'Mobile, Web, & Desktop applications',
      'For a full list of technologies and projects, click the links in the header',
    ],
  },
];
