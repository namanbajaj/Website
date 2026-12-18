import React, { useCallback, useEffect, useRef, useState } from 'react';
import ScrollAnimation from 'react-animate-on-scroll';
import { FaArrowAltCircleDown } from 'react-icons/fa';
import Icons from 'components/Icons';
import PopupModal from 'components/PopupModal';
import { ExperienceCardItem } from './experienceData';

const ICON_SIZE = 150;

interface ExperienceCardProps {
  item: ExperienceCardItem;
  delay: number;
}

export default function ExperienceCard({ item, delay }: ExperienceCardProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [showScrollArrow, setShowScrollArrow] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  const pages =
    item.do_multi_page && item.description
      ? React.Children.toArray(item.description.props.children).reverse()
      : [];

  const updateScrollArrow = useCallback(() => {
    const el = bodyRef.current;
    if (!el) return;
    const isScrollable = el.scrollHeight > el.clientHeight;
    const isAtBottom = Math.abs(el.scrollTop + el.clientHeight - el.scrollHeight) < 5;
    setShowScrollArrow(isScrollable && !isAtBottom);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
    const frameId = requestAnimationFrame(updateScrollArrow);
    return () => cancelAnimationFrame(frameId);
  }, [isOpen, pageIndex, updateScrollArrow]);

  const handleOpen = () => {
    document.body.classList.add('no-scroll');
    setPageIndex(0);
    setIsOpen(true);
  };

  const handleClose = () => {
    document.body.classList.remove('no-scroll');
    setIsOpen(false);
  };

  const isFirstPage = pageIndex === 0;
  const isLastPage = pageIndex >= pages.length - 1;

  return (
    <ScrollAnimation
      animateIn="animate__animated animate__fadeIn"
      duration={1}
      delay={delay}
      animateOnce={true}
    >
      <article className="surface-card experience-item">
        <h2 className="card-title">{item.title}</h2>
        <h3 className="card-icon">
          <Icons name={item.icon} size={ICON_SIZE} />
        </h3>
        <div className="experience-footer">
          <div className="experience-info">
            <h3>{item.subtitle}</h3>
            <p>{item.date}</p>
          </div>

          {item.description && (
            <PopupModal
              trigger={<a className="btn experience-btn">Responsibilities</a>}
              title={item.title}
              bodyId="experience-popup-content"
              bodyRef={bodyRef}
              onOpen={handleOpen}
              onClose={handleClose}
              onBodyScroll={updateScrollArrow}
              renderActions={
                item.do_multi_page
                  ? (close) => (
                      <div className="popup-actions experience-popup-nav">
                        <a
                          className={'btn' + (isFirstPage ? ' btn-disabled' : '')}
                          id="experience-prev-btn"
                          onClick={() => !isFirstPage && setPageIndex((p) => p - 1)}
                        >
                          Newer
                        </a>
                        <div>
                          <a className="btn" onClick={close}>
                            Close
                          </a>
                        </div>
                        <a
                          className={'btn' + (isLastPage ? ' btn-disabled' : '')}
                          id="experience-next-btn"
                          onClick={() => !isLastPage && setPageIndex((p) => p + 1)}
                        >
                          Older
                        </a>
                      </div>
                    )
                  : undefined
              }
            >
              {item.do_multi_page ? pages[pageIndex] : item.description}
              {showScrollArrow && (
                <div id="experience-scroll-arrow">
                  <FaArrowAltCircleDown size={25} />
                </div>
              )}
            </PopupModal>
          )}
        </div>
      </article>
    </ScrollAnimation>
  );
}
