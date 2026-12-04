'use client';
import { ChevronDown, GitCompareArrows, Sparkles } from 'lucide-react';
import { planets } from '@/lib/planets';
import Globe from './globe';

export default function Compare({
  a,
  b,
  setA,
  setB,
}: {
  a: string;
  b: string;
  setA: (v: string) => void;
  setB: (v: string) => void;
}) {
  const one = planets.find((p) => p.id === a)!;
  const two = planets.find((p) => p.id === b)!;
  const metrics: {
    label: string;
    key: 'diameter' | 'distance' | 'gravity' | 'period';
    unit: string;
  }[] = [
    { label: 'Diameter', key: 'diameter', unit: 'km' },
    { label: 'Distance from Sun', key: 'distance', unit: 'million km' },
    { label: 'Surface gravity', key: 'gravity', unit: 'm/s²' },
    { label: 'Orbital period', key: 'period', unit: 'Earth days' },
  ];
  return (
    <section className="compare-panel panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">THE COMPARISON LAB</span>
          <h2>A matter of perspective.</h2>
          <p>Two worlds. A whole different scale.</p>
        </div>
        <GitCompareArrows size={28} />
      </div>
      <div className="compare-worlds">
        {[
          { p: one, value: a, set: setA },
          { p: two, value: b, set: setB },
        ].map(({ p, value, set }, i) => (
          <div className="compare-world" key={i}>
            <Globe planet={p} />
            <label className="select-wrap">
              <span className="sr-only">
                {i === 0 ? 'First' : 'Second'} planet
              </span>
              <select value={value} onChange={(e) => set(e.target.value)}>
                {planets.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} />
            </label>
            <span>{p.kind}</span>
          </div>
        ))}
      </div>
      <div className="comparison-rows">
        {metrics.map((m) => (
          <div className="comparison-row" key={m.key}>
            <div>
              <strong>{one[m.key].toLocaleString('en-US')}</strong>
              <span>{m.unit}</span>
            </div>
            <div className="comparison-center">
              <span>{m.label}</span>
              <div className="comparison-bars">
                <i
                  style={{
                    width: `${(one[m.key] / Math.max(one[m.key], two[m.key])) * 100}%`,
                    background: one.color,
                  }}
                />
                <i
                  style={{
                    width: `${(two[m.key] / Math.max(one[m.key], two[m.key])) * 100}%`,
                    background: two.color,
                  }}
                />
              </div>
            </div>
            <div>
              <strong>{two[m.key].toLocaleString('en-US')}</strong>
              <span>{m.unit}</span>
            </div>
          </div>
        ))}
      </div>
      <p className="comparison-insight">
        <Sparkles size={17} />
        {one.name} is {(one.diameter / two.diameter).toFixed(2)}× the diameter
        of {two.name}.
      </p>
    </section>
  );
}
