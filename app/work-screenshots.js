'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function WorkScreenshots({ title, screenshots, caption }) {
  const [selected, setSelected] = useState(0);
  const current = screenshots[selected];

  return (
    <div className="work-screenshots" aria-label={`${title} screenshots`}>
      <a className="work-screenshot-image" href={current.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size ${title} ${current.label} screenshot in a new tab`}>
        <Image src={current.src} width={current.width} height={current.height} alt={current.alt} sizes="(max-width: 700px) 100vw, 50vw" />
      </a>
      <div className="work-screenshot-controls">
        <div className="work-screenshot-selector" role="group" aria-label={`Choose ${title} screenshot`}>
          {screenshots.map((screenshot, index) => (
            <button key={screenshot.src} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
              {screenshot.label}
            </button>
          ))}
        </div>
        <span className="work-screenshot-count" aria-hidden="true">{selected + 1} / {screenshots.length}</span>
      </div>
      {caption && <p className="work-screenshot-caption">{caption}</p>}
    </div>
  );
}
