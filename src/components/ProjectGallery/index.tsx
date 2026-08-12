import type {KeyboardEvent} from 'react';
import {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import clsx from 'clsx';

import styles from './styles.module.css';

type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  variant?: 'default' | 'logo';
};

type ProjectGalleryProps = {
  items: GalleryItem[];
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

export default function ProjectGallery({items}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const trackRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const activeItem = activeIndex === null ? null : items[activeIndex];
  const canUsePortal = typeof document !== 'undefined';

  function scrollGallery(direction: 'previous' | 'next') {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    track.scrollBy({
      left:
        direction === 'next'
          ? track.clientWidth * 0.82
          : -track.clientWidth * 0.82,
      behavior: 'smooth',
    });
  }

  function closeModal() {
    setActiveIndex(null);
    setZoom(MIN_ZOOM);
  }

  function openModal(index: number) {
    setActiveIndex(index);
    setZoom(MIN_ZOOM);
  }

  function showPrevious() {
    setActiveIndex((currentIndex) =>
      currentIndex === null
        ? currentIndex
        : (currentIndex - 1 + items.length) % items.length,
    );
    setZoom(MIN_ZOOM);
  }

  function showNext() {
    setActiveIndex((currentIndex) =>
      currentIndex === null ? currentIndex : (currentIndex + 1) % items.length,
    );
    setZoom(MIN_ZOOM);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      closeModal();
    }

    if (event.key === 'ArrowLeft') {
      showPrevious();
    }

    if (event.key === 'ArrowRight') {
      showNext();
    }
  }

  useEffect(() => {
    if (activeIndex === null) {
      return undefined;
    }

    document.body.classList.add('project-gallery-open');
    modalRef.current?.focus();

    return () => {
      document.body.classList.remove('project-gallery-open');
    };
  }, [activeIndex]);

  const modal =
    activeItem && canUsePortal
      ? createPortal(
          <div
            ref={modalRef}
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
            tabIndex={-1}
            onKeyDown={handleKeyDown}>
            <button
              className={styles.backdrop}
              type="button"
              onClick={closeModal}
              aria-label="Fechar galeria"
            />
            <button
              className={clsx(styles.modalSideButton, styles.modalPrevious)}
              type="button"
              onClick={showPrevious}
              aria-label="Imagem anterior">
              ‹
            </button>
            <button
              className={clsx(styles.modalSideButton, styles.modalNext)}
              type="button"
              onClick={showNext}
              aria-label="Proxima imagem">
              ›
            </button>
            <div className={styles.viewer}>
              <div className={styles.toolbar}>
                <span>{activeItem.caption}</span>
                <div className={styles.actions}>
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((currentZoom) =>
                        Math.max(MIN_ZOOM, currentZoom - ZOOM_STEP),
                      )
                    }>
                    -
                  </button>
                  <button type="button" onClick={() => setZoom(MIN_ZOOM)}>
                    {Math.round(zoom * 100)}%
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((currentZoom) =>
                        Math.min(MAX_ZOOM, currentZoom + ZOOM_STEP),
                      )
                    }>
                    +
                  </button>
                  <button type="button" onClick={closeModal}>
                    ×
                  </button>
                </div>
              </div>
              <div className={styles.imageScroller}>
                <img
                  className={clsx(
                    styles.modalImage,
                    activeItem.variant === 'logo' && styles.logoImage,
                  )}
                  src={activeItem.src}
                  alt={activeItem.alt}
                  style={{
                    width: `${zoom * 100}%`,
                    maxWidth: zoom === MIN_ZOOM ? '100%' : 'none',
                    maxHeight: zoom === MIN_ZOOM ? '100%' : 'none',
                  }}
                />
              </div>
              {activeIndex !== null && items.length > 1 && (
                <div className={styles.navActions}>
                  <button type="button" onClick={showPrevious}>
                    Anterior
                  </button>
                  <span>
                    {activeIndex + 1} / {items.length}
                  </span>
                  <button type="button" onClick={showNext}>
                    Proxima
                  </button>
                </div>
              )}
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <div className={styles.galleryShell}>
        <button
          className={styles.scrollButton}
          type="button"
          onClick={() => scrollGallery('previous')}
          aria-label="Ver imagens anteriores">
          ‹
        </button>
        <div className={styles.gallery} ref={trackRef}>
          {items.map((item, index) => (
            <button
              className={clsx(
                styles.thumbButton,
                item.variant === 'logo' && styles.logoThumb,
              )}
              key={item.src}
              type="button"
              onClick={() => openModal(index)}
              aria-label={`Abrir imagem: ${item.caption}`}>
              <img src={item.src} alt={item.alt} loading="lazy" />
              <span>{item.caption}</span>
            </button>
          ))}
        </div>
        <button
          className={styles.scrollButton}
          type="button"
          onClick={() => scrollGallery('next')}
          aria-label="Ver proximas imagens">
          ›
        </button>
      </div>

      {modal}
    </>
  );
}
