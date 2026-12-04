import type { Planet } from '@/lib/planets';

export default function Globe({
  planet,
  className = '',
}: {
  planet: Planet;
  className?: string;
}) {
  return (
    <span aria-hidden="true" className={`globe ${planet.id} ${className}`}>
      <span className="sphere" />
      <span className="planet-ring" />
    </span>
  );
}
