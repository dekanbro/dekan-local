'use client';

import { useEffect, useRef, useState } from 'react';

export default function HeroVideo() {
  const video = useRef(null);
  const surface = useRef(null);
  const [eligible, setEligible] = useState(false);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = navigator.connection;
    let idle;
    let timer;
    let disposed = false;
    function schedule() {
      if (idle !== undefined) window.cancelIdleCallback?.(idle);
      clearTimeout(timer);
      if (motion.matches || connection?.saveData) { setEligible(false); return; }
      if (document.readyState !== 'complete') return;
      const start = () => { if (!disposed) setEligible(true); };
      // Never compete with the initial HTML, fonts, or portrait.
      timer = window.setTimeout(() => {
        if ('requestIdleCallback' in window) idle = window.requestIdleCallback(start, { timeout: 3000 });
        else start();
      }, 1600);
    }
    window.addEventListener('load', schedule);
    motion.addEventListener('change', schedule);
    connection?.addEventListener('change', schedule);
    schedule();
    return () => {
      disposed = true;
      clearTimeout(timer);
      if (idle !== undefined) window.cancelIdleCallback?.(idle);
      window.removeEventListener('load', schedule);
      motion.removeEventListener('change', schedule);
      connection?.removeEventListener('change', schedule);
    };
  }, []);

  useEffect(() => {
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); }, { threshold: 0.05 });
    observer.observe(surface.current);
    document.addEventListener('visibilitychange', update);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, []);

  useEffect(() => { if (eligible && visible) setLoaded(true); }, [eligible, visible]);

  useEffect(() => {
    const element = video.current;
    if (eligible && loaded && visible && !autoplayBlocked) {
      element.playbackRate = 0.65;
      element.play().catch(error => { if (error.name === 'NotAllowedError') setAutoplayBlocked(true); });
    } else element.pause();
  }, [eligible, loaded, visible, autoplayBlocked]);

  // Fade toward the same still at both ends, concealing the loop's hard cut.
  useEffect(() => {
    if (!eligible || !ready || !visible || autoplayBlocked) return;
    const element = video.current;
    let frame;
    const paint = () => {
      const duration = element.duration;
      const distance = Number.isFinite(duration) ? Math.min(element.currentTime, Math.max(0, duration - element.currentTime)) : 0;
      const progress = Math.max(0, Math.min(1, distance / 1.4));
      const opacity = progress * progress * (3 - 2 * progress);
      element.style.setProperty('--loop-opacity', opacity.toFixed(4));
      frame = requestAnimationFrame(paint);
    };
    paint();
    return () => cancelAnimationFrame(frame);
  }, [eligible, ready, visible, autoplayBlocked]);

  return (
    <div className="hero-atmosphere" ref={surface}>
      <div className="hero-film" aria-hidden="true">
        <img className="hero-poster" src="/video/hero-mountains-poster.jpg" alt="" width="720" height="1096" fetchPriority="low" />
        <video ref={video} src={loaded && eligible ? '/video/hero-mountains.mp4' : undefined} className={ready && eligible ? 'is-ready' : ''} muted loop playsInline preload="none" tabIndex={-1} onPlaying={() => setReady(true)} onError={() => setReady(false)} />
      </div>
    </div>
  );
}
