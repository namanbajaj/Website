import React, { useState } from 'react';
import { IoInformationCircleOutline } from 'react-icons/io5';
import { ToolCategory } from 'types/tool';

const MS_PER_YEAR = 31556952000;

function formatToolNote(note: string, isLast: boolean): string {
  if (isLast && note.includes('Experience:')) {
    const monthYearExp = note.split(': ')[1];
    const expDate = new Date(
      monthYearExp.split('-').reverse().join('-') + '-01'
    ).getTime();
    const years = Math.trunc((Date.now() - expDate) / MS_PER_YEAR);
    return `Experience: ${years} years`;
  }
  return note;
}

interface ToolCategoryCardProps {
  category: ToolCategory;
}

export default function ToolCategoryCard({ category }: ToolCategoryCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedTool, setSelectedTool] = useState<{
    name: string;
    notes: string[];
  }>({ name: '', notes: [] });

  const notableCount = category.data.filter((item) => item.isNotable).length;
  const hasMoreItems = notableCount !== category.data.length;

  const visibleItems = isExpanded
    ? category.data
    : category.data.filter((item) => item.isNotable);

  return (
    <div className="surface-card tool-category">
      <div className={'tool-category-inner' + (isFlipped ? ' is-flipped' : '')}>
        <div className="tool-category-front">
          <h2>{category.name}</h2>
          <div className="tools-content">
            {visibleItems.map(({ id, icon, technology, experience, info }) => (
              <article key={id}>
                <div
                  onClick={() => {
                    if (info) {
                      setSelectedTool({ name: technology, notes: info });
                      setIsFlipped(true);
                    }
                  }}
                >
                  <h3>
                    {icon}&nbsp;{technology}
                  </h3>
                  <div className={'tool-experience-row' + (info ? ' clickable' : '')}>
                    {info && <IoInformationCircleOutline />}
                    <h5 className="text-light">{info ? 'Learn more' : experience}</h5>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {hasMoreItems && (
            <a
              className="btn see-more-btn"
              onClick={() => setIsExpanded((prev) => !prev)}
            >
              {isExpanded ? 'See Less' : 'See More'}
            </a>
          )}
        </div>

        <div className="tool-category-back">
          <h2>{selectedTool.name}</h2>
          <div className="tool-notes-grid">
            {selectedTool.notes.map((note, index) => (
              <div key={index}>
                <h3>
                  {formatToolNote(note, index === selectedTool.notes.length - 1)}
                </h3>
              </div>
            ))}
          </div>
          <a className="btn" onClick={() => setIsFlipped(false)}>
            Go back
          </a>
        </div>
      </div>
    </div>
  );
}
