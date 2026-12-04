'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  CircleHelp,
  Compass,
  ExternalLink,
  GitCompareArrows,
  Orbit,
  Search,
  Sparkles,
  Telescope,
  X,
} from 'lucide-react';
import dynamic from 'next/dynamic';
import Globe from './globe';
import SolarMap from './solar-map';
import PlanetDossier from './planet-dossier';
import Collection from './collection';
import SimulationControls from './simulation-controls';
import { parseCollection, STORAGE_KEY } from '@/lib/collection';
const Compare = dynamic(() => import('./compare'), {
  loading: () => (
    <div className="panel view-loading" role="status">
      Opening the comparison lab…
    </div>
  ),
});

import { FACT_SOURCE, formatDistance, planets } from '@/lib/planets';

type View = 'explore' | 'compare' | 'collection';

export default function Observatory() {
  const [view, setView] = useState<View>('explore');
  const [selected, setSelected] = useState('saturn');
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [resetKey, setResetKey] = useState(0);
  const daysRef = useRef(0);
  const [saved, setSaved] = useState<string[]>([]);
  const [storageReady, setStorageReady] = useState(false);
  const [notice, setNotice] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [helpOpen, setHelpOpen] = useState(false);
  const [compareA, setCompareA] = useState('earth');
  const [compareB, setCompareB] = useState('saturn');
  const searchDialog = useRef<HTMLDialogElement>(null);
  const helpDialog = useRef<HTMLDialogElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const planet = planets.find((p) => p.id === selected)!;
  const select = useCallback((id: string) => {
    setSelected(id);
    setSearchOpen(false);
    setQuery('');
    setView('explore');
  }, []);
  useEffect(() => {
    try {
      setSaved(
        parseCollection(
          localStorage.getItem(STORAGE_KEY),
          planets.map((p) => p.id),
        ),
      );
    } catch {
      /* Storage can be disabled by browser policy. */
    }
    setStorageReady(true);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      setPlaying(false);
  }, []);
  useEffect(() => {
    if (!storageReady) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      setNotice(
        'Browser storage is unavailable. Your collection will last for this session.',
      );
    }
  }, [saved, storageReady]);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(''), 4500);
    return () => clearTimeout(t);
  }, [notice]);
  useEffect(() => {
    const dialog = searchDialog.current;
    if (searchOpen) {
      dialog?.showModal();
      searchInput.current?.focus();
    } else dialog?.close();
  }, [searchOpen]);
  useEffect(() => {
    if (helpOpen) helpDialog.current?.showModal();
    else helpDialog.current?.close();
  }, [helpOpen]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      if (target.closest('input,select,textarea,dialog')) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }
      if (e.key === '?') {
        setHelpOpen(true);
        return;
      }
      if (target.closest('button,a')) return;
      if (e.code === 'Space' && view === 'explore') {
        e.preventDefault();
        setPlaying((v) => !v);
      }
      if (/^[1-8]$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey)
        select(planets[Number(e.key) - 1].id);
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [select, view]);
  function bookmark(id: string) {
    setSaved((s) => (s.includes(id) ? s.filter((v) => v !== id) : [...s, id]));
  }
  function compareWithEarth(id: string) {
    setCompareA(id);
    setCompareB(id === 'earth' ? 'saturn' : 'earth');
    setView('compare');
  }
  function reset() {
    daysRef.current = 0;
    setResetKey((v) => v + 1);
    setPlaying(false);
  }
  const filtered = planets.filter((p) =>
    `${p.name} ${p.kind}`.toLowerCase().includes(query.toLowerCase().trim()),
  );
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to explorer
      </a>
      <header className="app-header">
        <a className="brand" href="./" aria-label="Orrery home">
          <span className="brand-icon">
            <Orbit size={26} strokeWidth={1.3} />
          </span>
          ORRERY
          <span className="brand-divider" />
          <span className="brand-caption">A planetary playground</span>
        </a>
        <div className="header-actions">
          <span className="edition">MADE FOR THE CURIOUS</span>
          <button
            className="search-button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search planets"
          >
            <Search size={17} />
            <span>Find a world</span>
            <kbd>⌘ K</kbd>
          </button>
          <button
            className="icon-button help-button"
            onClick={() => setHelpOpen(true)}
            aria-label="About and keyboard shortcuts"
          >
            <CircleHelp size={19} />
          </button>
        </div>
      </header>
      <main id="main" className="main-shell">
        <div className="page-heading">
          <div>
            <div className="eyebrow">
              <span />
              YOUR WINDOW TO THE SOLAR SYSTEM
            </div>
            <h1>
              A little perspective.
              <br className="mobile-break" />
              <em> On a cosmic scale.</em>
            </h1>
            <p>Eight extraordinary worlds. One endless sense of wonder.</p>
          </div>
          <div className="system-badge">
            <span className="system-symbol">☉</span>
            <div>
              <strong>Sol system</strong>
              <span>Milky Way · Orion Arm</span>
            </div>
          </div>
        </div>
        <div className="workspace-bar">
          <nav aria-label="Explorer views">
            {(
              [
                { id: 'explore', label: 'Orbit explorer', icon: Compass },
                {
                  id: 'compare',
                  label: 'Compare worlds',
                  icon: GitCompareArrows,
                },
                { id: 'collection', label: 'My collection', icon: Bookmark },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setView(id)}
                className={`nav-tab ${view === id ? 'active' : ''}`}
                aria-current={view === id ? 'page' : undefined}
              >
                <Icon size={17} />
                {label}
                {id === 'collection' && saved.length > 0 && (
                  <span className="count">{saved.length}</span>
                )}
              </button>
            ))}
          </nav>
          <span className="workspace-caption">
            <Telescope size={15} /> A SPACE TO EXPLORE
          </span>
        </div>
        {view === 'explore' && (
          <>
            <div className="explorer-grid">
              <section
                className="orbit-panel panel"
                aria-label="Solar-system simulation"
              >
                <SolarMap
                  selected={selected}
                  onSelect={setSelected}
                  playing={playing}
                  speed={speed}
                  resetKey={resetKey}
                  daysRef={daysRef}
                />
                <SimulationControls
                  playing={playing}
                  onToggle={() => setPlaying((v) => !v)}
                  speed={speed}
                  onSpeedChange={setSpeed}
                  onReset={reset}
                  daysRef={daysRef}
                  resetKey={resetKey}
                />
              </section>
              <PlanetDossier
                planet={planet}
                isSaved={saved.includes(selected)}
                onToggleSave={() => bookmark(selected)}
                onSelect={setSelected}
                onCompare={compareWithEarth}
              />
            </div>
            <section className="worlds-section" aria-label="Choose a planet">
              <div className="worlds-heading">
                <h2>Choose your next world</h2>
                <span>A whole neighbourhood of possibility</span>
              </div>
              <div className="world-strip">
                {planets.map((p) => (
                  <button
                    key={p.id}
                    className={`world-card ${selected === p.id ? 'active' : ''}`}
                    onClick={() => setSelected(p.id)}
                    aria-pressed={selected === p.id}
                  >
                    <Globe planet={p} />
                    <strong>{p.name}</strong>
                    <span>{p.kind}</span>
                    {saved.includes(p.id) && (
                      <Bookmark
                        className="saved-marker"
                        size={12}
                        fill="currentColor"
                      />
                    )}
                  </button>
                ))}
              </div>
            </section>
            <div className="discovery-banner">
              <span className="discovery-icon">
                <Sparkles size={22} />
              </span>
              <div>
                <span className="eyebrow">A SMALL MOMENT OF WONDER</span>
                <p>{planet.fact}</p>
              </div>
              <span className="fact-tag">{planet.name} field note</span>
            </div>
          </>
        )}
        {view === 'compare' && (
          <Compare
            a={compareA}
            b={compareB}
            setA={setCompareA}
            setB={setCompareB}
          />
        )}
        {view === 'collection' && (
          <Collection
            saved={saved}
            onRemove={bookmark}
            onSelect={select}
            onBrowse={() => setView('explore')}
          />
        )}
        <footer className="app-footer">
          <span>
            <Orbit size={16} /> A little closer to the extraordinary.
          </span>
          <div>
            <a href={FACT_SOURCE} target="_blank" rel="noreferrer">
              Planetary data: NASA NSSDCA <ExternalLink size={12} />
            </a>
            <span className="footer-separator">/</span>
            <button onClick={() => setHelpOpen(true)}>
              About this playground
            </button>
          </div>
        </footer>
      </main>
      <dialog
        ref={searchDialog}
        aria-label="Find a world"
        onCancel={() => setSearchOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setSearchOpen(false);
        }}
        className="search-dialog"
      >
        <div className="search-input">
          <Search size={20} />
          <input
            ref={searchInput}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Where does your curiosity lead?"
            aria-label="Search planets by name or type"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                // Closing a native dialog restores focus before keyup. Cancel
                // activation so Enter cannot reopen its original trigger.
                e.preventDefault();
                e.stopPropagation();
                if (filtered[0]) select(filtered[0].id);
              }
            }}
          />
          <button
            className="icon-button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
          >
            <X size={19} />
          </button>
        </div>
        <div className="search-results">
          {filtered.length ? (
            filtered.map((p) => (
              <button key={p.id} onClick={() => select(p.id)}>
                <Globe planet={p} />
                <span>
                  <strong>{p.name}</strong>
                  <small>{p.kind}</small>
                </span>
                <span className="search-distance">
                  {formatDistance(p.distance)} km
                </span>
              </button>
            ))
          ) : (
            <p className="no-results">
              No worlds found. Try “Mars” or “ice giant”.
            </p>
          )}
        </div>
        <div className="dialog-footer">
          Find a world by name or type <kbd>esc to close</kbd>
        </div>
      </dialog>
      <dialog
        ref={helpDialog}
        aria-label="About Orrery and keyboard shortcuts"
        onCancel={() => setHelpOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setHelpOpen(false);
        }}
        className="help-dialog"
      >
        <button
          className="icon-button dialog-close"
          onClick={() => setHelpOpen(false)}
          aria-label="Close about"
        >
          <X size={20} />
        </button>
        <Orbit size={38} strokeWidth={1} className="peach" />
        <span className="eyebrow">WELCOME TO ORRERY</span>
        <h2>Stay a little curious.</h2>
        <p>
          An interactive sketchbook of our solar system, built to make the
          extraordinary feel a little closer.
        </p>
        <div className="model-note">
          <strong>A model, with a little imagination.</strong>
          <p>
            Planet sizes and orbital distances are compressed for readability.
            Circular orbits use real orbital periods, starting from artistic
            positions, not today’s sky. At 1× speed, one second represents 40
            Earth days. Mean temperatures are rounded and gas-giant values refer
            to atmospheric levels.
          </p>
        </div>
        <h3>Make yourself at home</h3>
        <dl className="shortcuts">
          <div>
            <dt>Find a world</dt>
            <dd>
              <kbd>Ctrl / ⌘</kbd> <kbd>K</kbd>
            </dd>
          </div>
          <div>
            <dt>Select a planet</dt>
            <dd>
              <kbd>1</kbd> – <kbd>8</kbd>
            </dd>
          </div>
          <div>
            <dt>Play or pause the explorer</dt>
            <dd>
              <kbd>Space</kbd>
            </dd>
          </div>
          <div>
            <dt>Open this guide</dt>
            <dd>
              <kbd>?</kbd>
            </dd>
          </div>
        </dl>
        <a
          className="source-link"
          href={FACT_SOURCE}
          target="_blank"
          rel="noreferrer"
        >
          Explore the NASA planetary fact sheets <ExternalLink size={14} />
        </a>
      </dialog>
      <div className="toast" role="status" aria-live="polite">
        {notice && (
          <>
            <Check size={16} />
            {notice}
          </>
        )}
      </div>
    </>
  );
}
