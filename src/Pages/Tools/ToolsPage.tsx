import React from 'react';
import { useLongPress } from 'use-long-press';
import PageLayout from 'components/PageLayout';
import ToolCategoryCard from './ToolCategoryCard';
import { invalidateTechNotesCache, useTechNotes } from './useTechNotes';
import './ToolsPage.css';

export default function ToolsPage() {
  const categories = useTechNotes();

  const longPressHandlers = useLongPress(invalidateTechNotesCache, {
    threshold: 2000,
  });

  return (
    <PageLayout>
      <section id="Languages">
        <div className="section-header">
          <h1 {...longPressHandlers()}>Languages and Technologies</h1>
        </div>
        <div className="tools-grid">
          {categories.map((category) => (
            <ToolCategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
