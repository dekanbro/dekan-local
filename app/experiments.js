'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { experiments } from './content';

const origin = 'https://portal-artifacts-production.up.railway.app';


// Stable screenshot cards expand into a feature with sibling previews.
export default function Experiments({ items = experiments, compact = false, galleryId = 'experiment-details' }) {
  const [selected, setSelected] = useState(null);
  const [peek, setPeek] = useState(null);
  const hoverZones = useRef([]);
  const [columns, setColumns] = useState(compact ? 2 : 3);
  useEffect(() => {
    const phone = window.matchMedia('(max-width: 700px)');
    const tablet = window.matchMedia('(max-width: 900px)');
    const update = () => setColumns(phone.matches ? 1 : compact || tablet.matches ? 2 : 3);
    update();
    phone.addEventListener('change', update);
    tablet.addEventListener('change', update);
    return () => {
      phone.removeEventListener('change', update);
      tablet.removeEventListener('change', update);
    };
  }, [compact]);
  const grid = useRef(null);
  const before = useRef(new Map());
  const closeButton = useRef(null);
  const previousSelected = useRef(null);

  function captureLayout() {
    before.current = new Map(Array.from(grid.current.querySelectorAll('[data-id]')).map(card => [card.dataset.id, card.getBoundingClientRect()]));
  }
  function open(id) { captureLayout(); setPeek(null); setSelected(id); }
  function close() { captureLayout(); setPeek(null); setSelected(null); }
  function rememberHoverZones(event) {
    if (event.pointerType === 'touch') return;
    hoverZones.current = Array.from(grid.current.querySelectorAll('.elastic-card:not(.is-expanded)')).map(card => ({ id: card.dataset.id, rect: card.getBoundingClientRect() }));
  }
  function stretch(event) {
    if (event.pointerType === 'touch' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const hit = hoverZones.current.find(({ rect }) => event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom);
    setPeek(hit?.id ?? null);
  }

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Keep the clicked tile at the same viewport position when moving the panel.
    const anchor = selected || previousSelected.current;
    const firstAnchor = before.current.get(selected && previousSelected.current ? previousSelected.current : anchor);
    const tile = grid.current.querySelector(`[data-id="${anchor}"]`);
    if (firstAnchor && tile) {
      const delta = tile.getBoundingClientRect().top - firstAnchor.top;
      if (Math.abs(delta) > 1) {
        window.scrollBy({ top: delta, behavior: 'instant' });
      }
    }
    for (const card of grid.current.querySelectorAll('[data-id]')) {
      card.getAnimations().forEach(animation => animation.cancel());
      const first = before.current.get(card.dataset.id);
      const last = card.getBoundingClientRect();
      if (first?.width && first.height && !reduced && last.width && last.height) {
        card.animate([
          { transform: `translate(${first.left - last.left}px, ${first.top - last.top}px) scale(${first.width / last.width}, ${first.height / last.height})` },
          { transform: 'none' },
        ], { duration: 350, easing: 'cubic-bezier(.2,.82,.2,1)' });
      }
    }
    if (selected !== previousSelected.current) {
      if (selected) closeButton.current?.focus({ preventScroll: true });
      else grid.current.querySelector(`[data-id="${previousSelected.current}"] button`)?.focus({ preventScroll: true });
      previousSelected.current = selected;
    }
    before.current.clear();
  }, [selected, columns]);

  const peekIndex = items.findIndex(item => item.id === peek);
  const rows = Array.from({ length: Math.ceil(items.length / columns) }, (_, row) => items.slice(row * columns, (row + 1) * columns));
  function rowTracks(row) {
    return Array.from({ length: columns }, (_, column) => Math.floor(peekIndex / columns) !== row ? '1fr' : column === peekIndex % columns ? '1.5fr' : '.75fr').join(' ');
  }
  const active = items.find(item => item.id === selected);
  const activeIndex = items.findIndex(item => item.id === selected);

  function renderCard(item, index, thumbnail = false) {
    const expanded = selected === item.id;
    const screenshot = item.image || `/experiments/${item.id}.png`;
    return <article key={item.id} data-id={item.id}
      style={{ ...(thumbnail ? { flexBasis: `${peek && peek !== selected ? peek === item.id ? 210 : Math.max(90, 140 - 70 / Math.max(1, items.length - 2)) : 140}px` } : {}), transformOrigin: `${index % columns === 0 ? 'left' : index % columns === columns - 1 ? 'right' : 'center'} center` }}
      className={`elastic-card ${!expanded && peek === item.id ? 'is-peek' : ''} ${expanded ? 'is-expanded' : ''} ${thumbnail ? 'is-thumbnail' : ''}`}>
      {expanded ? <div className="elastic-detail" id={`${galleryId}-${item.id}`}>
        <button ref={closeButton} type="button" className="gallery-back" aria-expanded="true" onClick={close}>← {compact ? 'All local projects' : 'Back to the collection'}<span aria-hidden="true">×</span></button>
        <img className="elastic-detail-image" src={screenshot} alt={item.imageAlt || `Screenshot of ${item.title}`} width="1280" height="720" />
        <div className="elastic-detail-copy"><p className="work-role">{String(index + 1).padStart(2, '0')} / {item.category}</p><h3>{item.title}</h3><p>{item.description}</p>
          <a href={item.href || `${origin}/${item.id}/`} target="_blank" rel="noopener noreferrer">{item.action} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a><span className="experiment-destination">Opens in a new tab</span>
        </div>
      </div> : <button type="button" className="elastic-trigger" aria-expanded="false" aria-label={`${thumbnail ? 'View' : 'Unfold'} ${item.title}: ${item.category}`} onFocus={() => { if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setPeek(item.id); }} onBlur={() => setPeek(null)} onClick={() => open(item.id)}>
        <span className="elastic-visual"><img src={screenshot} alt="" width="1280" height="720" loading="lazy" />{!thumbnail && <span className="elastic-open" aria-hidden="true">+</span>}</span>
        <span className="elastic-caption"><span><span className="elastic-title">{item.title}</span>{!thumbnail && <span className="elastic-category">{item.category}</span>}</span>{!thumbnail && <span className="elastic-number">{String(index + 1).padStart(2, '0')}</span>}</span>
        {compact && !thumbnail && <span className="elastic-summary">{item.summary}</span>}
      </button>}
    </article>;
  }

  return (
    <>
      <div className="gallery-guide"><span>{String(items.length).padStart(2, '0')} / {compact ? 'Local projects' : 'The collection'}</span><span><span className="gallery-hint-hover">{active ? 'Select a preview to switch' : 'Hover to stretch · Select to unfold'}</span><span className="gallery-hint-touch">{active ? 'Swipe previews or tap to switch' : 'Tap a card to explore'}</span></span></div>
      <div ref={grid} className={`elastic-gallery stable-gallery compact-gallery ${active ? 'selection-gallery' : ''}`} style={{ gridTemplateColumns: 'minmax(0, 1fr)' }}
        onPointerEnter={rememberHoverZones} onPointerMove={stretch} onPointerLeave={() => setPeek(null)}
        onKeyDown={event => { if (event.key === 'Escape' && selected) { event.preventDefault(); close(); } }}>
        {active ? renderCard(active, activeIndex) : rows.map((row, rowIndex) => <div className="gallery-row" key={rowIndex} style={{ gridTemplateColumns: rowTracks(rowIndex) }}>{row.map((item, column) => renderCard(item, rowIndex * columns + column))}</div>)}
        {active && <div className="gallery-thumbnails" onPointerEnter={rememberHoverZones} onPointerLeave={() => setPeek(null)} role="group" aria-label={compact ? 'Other local projects' : 'Other experiments'}>
          {items.map((item, index) => item.id !== selected ? renderCard(item, index, true) : null)}
        </div>}
      </div>
      {!compact && <p className="experiment-footnote">Built as modules for the RaidGuild Portal. <a href="https://github.com/raid-guild/portal-artifacts" target="_blank" rel="noopener noreferrer">Browse the source ↗</a></p>}
    </>
  );
}
