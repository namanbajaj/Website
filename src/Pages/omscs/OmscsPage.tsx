import React from 'react';
import PageLayout from 'components/PageLayout';
import CourseSection from './CourseSection';
import { omscsCoursesData } from './omscsData';
import './OmscsPage.css';

export default function OmscsPage() {
  return (
    <PageLayout>
      {omscsCoursesData.map((course) => (
        <CourseSection key={course.id} course={course} />
      ))}
    </PageLayout>
  );
}
