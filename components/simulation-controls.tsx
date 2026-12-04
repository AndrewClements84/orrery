'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, Pause, Play, RotateCcw } from 'lucide-react';

type Props = {
  playing: boolean;
  onToggle: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  onReset: () => void;
  daysRef: React.RefObject<number>;
  resetKey: number;
};

export default function SimulationControls({
  playing,
  onToggle,
  speed,
  onSpeedChange,
  onReset,
  daysRef,
  resetKey,
}: Props) {
  const [elapsed, setElapsed] = useState(() => Math.floor(daysRef.current));
  useEffect(() => {
    setElapsed(Math.floor(daysRef.current));
    if (!playing) return;
    const timer = window.setInterval(
      () => setElapsed(Math.floor(daysRef.current)),
      500,
    );
    return () => window.clearInterval(timer);
  }, [playing, daysRef, resetKey]);

  return (
    <div className="simulation-controls">
      <div className="playback">
        <button
          className="play-button"
          onClick={onToggle}
          aria-label={playing ? 'Pause simulation' : 'Play simulation'}
        >
          {playing ? (
            <Pause size={16} fill="currentColor" />
          ) : (
            <Play size={16} fill="currentColor" />
          )}
        </button>
        <div>
          <strong>{playing ? 'In motion' : 'Take your time'}</strong>
          <span>
            {playing
              ? '40 Earth days per second at 1×'
              : 'Press play to explore the orbits'}
          </span>
        </div>
      </div>
      <div className="time-controls">
        <label className="select-wrap speed-select">
          <span className="sr-only">Simulation speed</span>
          <select
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
          >
            <option value={0.25}>0.25× speed</option>
            <option value={1}>1× speed</option>
            <option value={10}>10× speed</option>
          </select>
          <ChevronDown size={13} />
        </label>
        <span
          className="elapsed"
          aria-label={`${elapsed} simulated Earth days`}
        >
          +{elapsed.toLocaleString('en-US')} d
        </span>
        <button
          className="icon-button"
          onClick={onReset}
          aria-label="Reset simulation"
        >
          <RotateCcw size={16} />
        </button>
      </div>
    </div>
  );
}
