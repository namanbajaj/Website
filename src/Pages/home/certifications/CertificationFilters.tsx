import React from 'react';

export type CertificationFilter = 'all' | 'certifications' | 'coursework';

const FILTER_OPTIONS: { value: CertificationFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'certifications', label: 'Certifications' },
  { value: 'coursework', label: 'Coursework' },
];

interface CertificationFilterButtonsProps {
  activeFilter: CertificationFilter;
  onSelect: (filter: CertificationFilter) => void;
  onClosePopup: () => void;
  className: string;
}

export function CertificationFilterButtons({
  activeFilter,
  onSelect,
  onClosePopup,
  className,
}: CertificationFilterButtonsProps) {
  return (
    <div className={className}>
      {FILTER_OPTIONS.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onSelect(value)}
          className={activeFilter === value ? 'btn' : 'btn btn-inactive'}
        >
          {label}
        </button>
      ))}
      <button className="btn filter-close-btn" onClick={onClosePopup}>
        X
      </button>
      <div className="filter-divider" style={{ visibility: 'hidden' }} />
    </div>
  );
}

interface CertificationFilterPopupProps {
  activeFilter: CertificationFilter;
  onSelect: (filter: CertificationFilter) => void;
  onClose: () => void;
}

export function CertificationFilterPopup({
  activeFilter,
  onSelect,
  onClose,
}: CertificationFilterPopupProps) {
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).classList.contains('popup-backdrop')) {
      onClose();
    }
  };

  return (
    <div className="popup-backdrop" onClick={handleBackdropClick}>
      <div className="filter-popup">
        <CertificationFilterButtons
          activeFilter={activeFilter}
          onSelect={onSelect}
          onClosePopup={onClose}
          className="filter-popup-buttons"
        />
      </div>
    </div>
  );
}
