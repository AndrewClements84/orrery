'use client';
import { memo, useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import { planets, orbitalPosition } from '@/lib/planets';
import Globe from './globe';

function SolarMap({
  selected,
  onSelect,
  playing,
  speed,
  resetKey,
  daysRef,
}: {
  selected: string;
  onSelect: (id: string) => void;
  playing: boolean;
  speed: number;
  resetKey: number;
  daysRef: React.RefObject<number>;
}) {
  const nodes = useRef<Record<string, HTMLButtonElement | null>>({});
  const [expanded, setExpanded] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let frame = 0,
      last = 0;
    let width = stage.clientWidth,
      height = stage.clientHeight;
    function draw() {
      for (const p of planets) {
        const pos = orbitalPosition(p, daysRef.current);
        const node = nodes.current[p.id];
        if (node) {
          node.style.left = '0';
          node.style.top = '0';
          node.style.transform = `translate3d(${(pos.x / 1000) * width}px, ${(pos.y / 650) * height}px, 0) translate(-50%, -50%)`;
        }
      }
    }
    function animate(time: number) {
      if (last)
        daysRef.current += Math.min((time - last) / 1000, 0.1) * 40 * speed;
      last = time;
      draw();
      frame = requestAnimationFrame(animate);
    }
    function syncVisibility() {
      cancelAnimationFrame(frame);
      last = 0;
      if (playing && !document.hidden) frame = requestAnimationFrame(animate);
    }
    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      draw();
    });
    resize.observe(stage);
    document.addEventListener('visibilitychange', syncVisibility);
    draw();
    syncVisibility();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, [playing, speed, resetKey, daysRef]);
  useEffect(() => {
    if (!expanded) return;
    const previous = document.activeElement as HTMLElement | null;
    const close =
      mapRef.current?.querySelector<HTMLButtonElement>('.map-expand');
    close?.focus();
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') setExpanded(false);
      if (e.key === 'Tab') {
        const buttons = Array.from(
          mapRef.current?.querySelectorAll<HTMLButtonElement>('button') ?? [],
        );
        if (e.shiftKey && document.activeElement === buttons[0]) {
          e.preventDefault();
          buttons.at(-1)?.focus();
        } else if (!e.shiftKey && document.activeElement === buttons.at(-1)) {
          e.preventDefault();
          buttons[0]?.focus();
        }
      }
    }
    document.addEventListener('keydown', key);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', key);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [expanded]);
  return (
    <div
      ref={mapRef}
      className={`solar-map ${expanded ? 'expanded' : ''}`}
      role={expanded ? 'dialog' : undefined}
      aria-modal={expanded || undefined}
      aria-label="Interactive orbital map"
    >
      <div className="map-top">
        <span>
          <span className="live-dot" /> SOL SYSTEM{' '}
          <span className="map-coordinate">/ HELIOCENTRIC VIEW</span>
        </span>
        <button
          className="icon-button map-expand"
          onClick={() => setExpanded(!expanded)}
          aria-label={expanded ? 'Close expanded map' : 'Expand orbital map'}
        >
          {expanded ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
        </button>
      </div>
      <div
        ref={stageRef}
        className={`orbit-stage ${playing ? 'is-playing' : ''}`}
      >
        <svg className="orbit-lines" viewBox="0 0 1000 650" aria-hidden="true">
          <defs>
            <radialGradient id="sun-halo">
              <stop stopColor="#d89958" stopOpacity=".15" />
              <stop offset="1" stopColor="#d89958" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="500" cy="325" r="150" fill="url(#sun-halo)" />
          <path
            d="M35 325H965M500 32V618"
            stroke="#232832"
            strokeDasharray="3 9"
            opacity=".6"
          />
          {planets.map((p) => (
            <ellipse
              key={p.id}
              cx="500"
              cy="325"
              rx={p.radius}
              ry={p.radius * 0.59}
              fill="none"
              stroke={selected === p.id ? '#8c7868' : '#2b313b'}
              strokeWidth={selected === p.id ? '1.3' : '.85'}
              strokeDasharray={selected === p.id ? '4 4' : undefined}
            />
          ))}
          <ellipse
            cx="500"
            cy="325"
            rx="237"
            ry="140"
            fill="none"
            stroke="#31343b"
            strokeWidth="12"
            strokeDasharray="1 10"
            opacity=".5"
          />
        </svg>
        <div className="sun">
          <span />
          <small>SUN</small>
        </div>
        {planets.map((p) => {
          const pos = orbitalPosition(p, 0);
          return (
            <button
              key={p.id}
              ref={(el) => {
                nodes.current[p.id] = el;
              }}
              onClick={() => onSelect(p.id)}
              aria-label={`Explore ${p.name}`}
              aria-pressed={selected === p.id}
              className={`map-planet ${selected === p.id ? 'selected' : ''}`}
              style={
                {
                  left: `${pos.x / 10}%`,
                  top: `${pos.y / 6.5}%`,
                  '--planet-size': `${p.size}px`,
                } as React.CSSProperties
              }
            >
              <span className="planet-target">
                <Globe planet={p} />
              </span>
              <span className="map-planet-label">
                {p.name}
                <span>{selected === p.id ? 'SELECTED' : ''}</span>
              </span>
            </button>
          );
        })}
        <span className="belt-label">ASTEROID BELT</span>
      </div>
      <div className="map-bottom">
        <span>
          <span className="crosshair">+</span> Click a world. Get a little lost.
        </span>
        <span>Illustrative orbits · not to scale</span>
      </div>
    </div>
  );
}

export default memo(SolarMap);
