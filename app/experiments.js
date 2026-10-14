'use client';

import { useEffect, useRef, useState } from 'react';
import { experiments } from './content';
import styles from './experiments.module.css';

const origin = 'https://portal-artifacts-production.up.railway.app';

// Cards stay in their original rows while the selected story opens beside them.
export default function Experiments({ items = experiments, compact = false, galleryId = 'experiment-details' }) {
  const [selected, setSelected] = useState(null);
  const [peek, setPeek] = useState(null);
  const [columns, setColumns] = useState(compact ? 2 : 3);
  const grid = useRef(null);
  const closeButton = useRef(null);
  const previous = useRef(null);
  const zones = useRef([]);
  const pointer = useRef(null);
  const hoverFrame = useRef(null);
  const scheduleHoverRef = useRef(null);
  const active = items.find(item => item.id === selected);

  useEffect(() => {
    const root = grid.current;
    if (!root) return;
    let lastWidth = -1;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      if (Math.abs(width - lastWidth) < 1) return;
      lastWidth = width;
      const phone = window.matchMedia('(max-width: 700px)').matches;
      setColumns(phone ? 1 : compact ? Math.max(1, Math.floor(width / 200)) : Math.max(2, Math.floor(width / 190)));
      zones.current = [];
      setPeek(null);
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, [compact]);

  useEffect(() => {
    const invalidate = () => {
      zones.current = [];
      scheduleHoverRef.current?.();
    };
    window.addEventListener('scroll', invalidate, { capture: true, passive: true });
    window.addEventListener('resize', invalidate);
    return () => {
      window.removeEventListener('scroll', invalidate, true);
      window.removeEventListener('resize', invalidate);
      if (hoverFrame.current !== null) cancelAnimationFrame(hoverFrame.current);
    };
  }, []);

  useEffect(() => {
    if (selected) {
      closeButton.current?.focus({ preventScroll: true });
      if (compact || window.matchMedia('(max-width: 800px)').matches) {
        closeButton.current?.closest('aside')?.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    } else if (previous.current) {
      grid.current?.querySelector(`[data-gallery-id="${previous.current}"] button`)?.focus({ preventScroll: true });
    }
    previous.current = selected;
    zones.current = [];
  }, [selected, compact]);

  const focusedCard = () => grid.current?.querySelector('[data-gallery-id]:focus-within')?.dataset.galleryId || null;
  const reconcileHover = () => {
    hoverFrame.current = null;
    if (!grid.current) return;
    if (!pointer.current) {
      const focused = focusedCard();
      setPeek(current => current === focused ? current : focused);
      return;
    }
    // Use equal resting slots so an animating card cannot steal its neighbor's pointer.
    if (!zones.current.length) {
      zones.current = Array.from(grid.current.querySelectorAll('[data-gallery-row]')).flatMap(row => {
        const bounds = row.getBoundingClientRect();
        const width = bounds.width / columns;
        return Array.from(row.querySelectorAll('[data-gallery-id]')).map((card, index) => ({
          id: card.dataset.galleryId, left: bounds.left + index * width,
          right: bounds.left + (index + 1) * width, top: bounds.top, bottom: bounds.bottom,
        }));
      });
    }
    const { x, y } = pointer.current;
    const hit = zones.current.find(zone => x >= zone.left && x <= zone.right && y >= zone.top && y <= zone.bottom);
    const next = hit?.id || null;
    setPeek(current => current === next ? current : next);
  };
  const scheduleHover = () => {
    if (hoverFrame.current === null) hoverFrame.current = requestAnimationFrame(reconcileHover);
  };
  scheduleHoverRef.current = scheduleHover;
  const select = id => { setPeek(null); pointer.current = null; setSelected(id); };
  const rows = Array.from({ length: Math.ceil(items.length / columns) }, (_, index) => items.slice(index * columns, (index + 1) * columns));

  return <div className={`${styles.gallery} ${compact ? styles.compact : ''}`} onKeyDown={event => {
    if (event.key === 'Escape' && selected) { event.preventDefault(); select(null); }
  }}>
    <div className={styles.guide}>
      <span>{String(items.length).padStart(2, '0')} / {compact ? 'Local projects' : 'The collection'}</span>
      <span>{active ? 'Select a preview to switch' : 'Select a tile to unfold'}</span>
    </div>
    <div className={styles.layout}>
      <div ref={grid} className={styles.previews} role="group" aria-label={compact ? 'Local project previews' : 'Experiment previews'}
        onPointerEnter={() => { zones.current = []; }}
        onPointerLeave={() => { pointer.current = null; setPeek(focusedCard()); }}
        onPointerMove={event => {
          if (event.pointerType === 'touch' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
          pointer.current = { x: event.clientX, y: event.clientY };
          scheduleHover();
        }}>
        {rows.map((row, rowIndex) => <div key={rowIndex} data-gallery-row className={styles.row}
          style={{ gridTemplateColumns: Array.from({ length: columns }, (_, index) => row[index]?.id === peek ? 'minmax(0, 1.5fr)' : 'minmax(0, 1fr)').join(' ') }}>
          {row.map((item, columnIndex) => {
            const index = rowIndex * columns + columnIndex;
            const screenshot = item.image || `/experiments/${item.id}.png`;
            return <article key={item.id} data-gallery-id={item.id} data-peek={peek === item.id} className={styles.card}>
              <button type="button" aria-expanded={selected === item.id} aria-controls={galleryId}
                aria-label={`View ${item.title}. ${item.category}. ${item.summary || item.description}`}
                onClick={() => select(item.id)} onFocus={() => setPeek(item.id)} onBlur={() => setPeek(null)}>
                <span className={styles.visual}><img src={screenshot} alt="" width="1280" height="720" loading="lazy"/><span className={styles.open} aria-hidden="true">+</span></span>
                <span className={styles.caption}><strong>{item.title}</strong><small>{compact ? item.summary || item.category : item.category}</small><span className={styles.number}>{String(index + 1).padStart(2, '0')}</span></span>
              </button>
            </article>;
          })}
        </div>)}
      </div>
      <aside className={`${styles.detail} ${active ? styles.hasSelection : ''}`} id={galleryId} aria-label={compact ? 'Local project details' : 'Experiment details'}>
        {active ? <>
          <button ref={closeButton} type="button" className={styles.back} onClick={() => select(null)}>← {compact ? 'All local projects' : 'Back to the collection'} <span aria-hidden="true">×</span></button>
          <img className={styles.detailImage} src={active.image || `/experiments/${active.id}.png`} alt={active.imageAlt || `Screenshot of ${active.title}`} width="1280" height="720" />
          <div className={styles.detailCopy}>
            <p className={styles.role}>{String(items.findIndex(item => item.id === active.id) + 1).padStart(2, '0')} / {active.category}</p>
            <h3>{active.title}</h3>
            <p>{active.description}</p>
            <a href={active.href || `${origin}/${active.id}/`} target="_blank" rel="noopener noreferrer">{active.action} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
            <span className={styles.destination}>Opens in a new tab</span>
          </div>
        </> : <div className={styles.empty}><span aria-hidden="true">↖</span><h3>Follow your curiosity.</h3><p>Select a card to see more, then open the project in a new tab.</p></div>}
      </aside>
    </div>
    {!compact && <p className={styles.footnote}>Built as modules for the RaidGuild Portal. <a href="https://github.com/raid-guild/portal-artifacts" target="_blank" rel="noopener noreferrer">Browse the source ↗</a></p>}
  </div>;
}
