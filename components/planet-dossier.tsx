import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  GitCompareArrows,
} from 'lucide-react';
import {
  planets,
  formatDistance,
  formatPeriod,
  type Planet,
} from '@/lib/planets';
import Globe from './globe';
type Props = {
  planet: Planet;
  isSaved: boolean;
  onToggleSave: () => void;
  onSelect: (id: string) => void;
  onCompare: (id: string) => void;
};
export default function PlanetDossier({
  planet,
  isSaved,
  onToggleSave,
  onSelect,
  onCompare,
}: Props) {
  return (
    <aside className="dossier panel" aria-label={`${planet.name} dossier`}>
      <div className="dossier-top">
        <span className="eyebrow">IN FOCUS</span>
        <button
          className={`icon-button bookmark-button ${isSaved ? 'is-saved' : ''}`}
          aria-label={
            isSaved
              ? `Remove ${planet.name} from collection`
              : `Save ${planet.name} to collection`
          }
          aria-pressed={isSaved}
          onClick={() => onToggleSave()}
        >
          <Bookmark size={19} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="hero-planet" key={planet.id}>
        <div
          className="planet-aura"
          style={{
            background: `radial-gradient(ellipse, ${planet.color}16, transparent 65%)`,
          }}
        />
        <Globe planet={planet} />
        <span className="planet-orbit" />
      </div>
      <div className="dossier-name">
        <div>
          <span className="eyebrow">{planet.kind}</span>
          <h2>{planet.name}</h2>
        </div>
        <div className="planet-pagination">
          <button
            className="icon-button"
            aria-label="Previous planet"
            onClick={() =>
              onSelect(planets[(planets.indexOf(planet) + 7) % 8].id)
            }
          >
            <ChevronLeft size={17} />
          </button>
          <button
            className="icon-button"
            aria-label="Next planet"
            onClick={() =>
              onSelect(planets[(planets.indexOf(planet) + 1) % 8].id)
            }
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
      <p className="planet-description">{planet.description}</p>
      <dl className="planet-stats">
        <div>
          <dt>DIAMETER</dt>
          <dd>
            {planet.diameter.toLocaleString('en-US')} <small>km</small>
          </dd>
        </div>
        <div>
          <dt>YEAR LENGTH</dt>
          <dd>{formatPeriod(planet.period)}</dd>
        </div>
        <div>
          <dt>FROM THE SUN</dt>
          <dd>
            {formatDistance(planet.distance)} <small>km</small>
          </dd>
        </div>
        <div>
          <dt>MEAN TEMP.</dt>
          <dd>
            {planet.temperature} <small>°C</small>
          </dd>
        </div>
      </dl>
      <button className="compare-link" onClick={() => onCompare(planet.id)}>
        <GitCompareArrows size={16} />
        Compare with {planet.id === 'earth' ? 'Saturn' : 'Earth'}
        <span>+</span>
      </button>
    </aside>
  );
}
