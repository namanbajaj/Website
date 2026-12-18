import React from 'react';
import Popup from 'reactjs-popup';

interface PopupModalProps {
  trigger: React.JSX.Element;
  title: string;
  children: React.ReactNode;
  contentStyle?: React.CSSProperties;
  disabled?: boolean;
  bodyId?: string;
  bodyRef?: React.RefObject<HTMLDivElement>;
  onOpen?: () => void;
  onClose?: () => void;
  onBodyScroll?: () => void;
  renderActions?: (close: () => void) => React.ReactNode;
}

export default function PopupModal({
  trigger,
  title,
  children,
  contentStyle,
  disabled,
  bodyId,
  bodyRef,
  onOpen,
  onClose,
  onBodyScroll,
  renderActions,
}: PopupModalProps) {
  return (
    <Popup
      trigger={trigger}
      modal
      contentStyle={contentStyle}
      disabled={disabled}
      onOpen={onOpen}
      onClose={onClose}
    >
      {
        // @ts-ignore - issue with reactjs-popup library types
        (close: () => void) => (
          <div>
            <div className="popup-backdrop" onClick={close} />
            <div className="popup-window animate__animated animate__zoomIn">
              <div className="popup-header">{title}</div>
              <div
                className="popup-body"
                id={bodyId}
                ref={bodyRef}
                onScroll={onBodyScroll}
              >
                {children}
              </div>
              {renderActions ? (
                renderActions(close)
              ) : (
                <div className="popup-actions">
                  <a className="btn" onClick={close}>
                    Close
                  </a>
                </div>
              )}
            </div>
          </div>
        )
      }
    </Popup>
  );
}
