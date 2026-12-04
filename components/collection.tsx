import { Bookmark, Orbit, X } from 'lucide-react';
import { planets } from '@/lib/planets';
import Globe from './globe';
type Props = {
  saved: string[];
  onRemove: (id: string) => void;
  onSelect: (id: string) => void;
  onBrowse: () => void;
};
export default function Collection({
  saved,
  onRemove,
  onSelect,
  onBrowse,
}: Props) {
  return (
    <section className="collection-panel panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">YOUR LITTLE CORNER OF THE COSMOS</span>
          <h2>Keep your curiosity close.</h2>
          <p>Saved worlds live here, ready for your next visit.</p>
        </div>
        <Bookmark size={26} />
      </div>
      {saved.length === 0 ? (
        <div className="empty-collection">
          <Orbit size={70} strokeWidth={0.7} />
          <h3>A universe of possibilities.</h3>
          <p>Use the bookmark on any planet to start your collection.</p>
          <button className="primary-button" onClick={onBrowse}>
            Explore the solar system
          </button>
        </div>
      ) : (
        <div className="collection-grid">
          {planets
            .filter((p) => saved.includes(p.id))
            .map((p) => (
              <article key={p.id} className="collection-card">
                <button
                  className="icon-button"
                  aria-label={`Remove ${p.name} from collection`}
                  onClick={() => onRemove(p.id)}
                >
                  <X size={17} />
                </button>
                <Globe planet={p} />
                <span className="eyebrow">{p.kind}</span>
                <h3>{p.name}</h3>
                <p>{p.tagline}</p>
                <button
                  className="primary-button"
                  onClick={() => onSelect(p.id)}
                >
                  Explore {p.name}
                </button>
              </article>
            ))}
        </div>
      )}
      <p className="storage-note">
        Stored in this browser. No account, no tracking.
      </p>
    </section>
  );
}
