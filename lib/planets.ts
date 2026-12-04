export type Planet = {
  id: string;
  name: string;
  kind: string;
  tagline: string;
  description: string;
  diameter: number;
  distance: number;
  period: number;
  gravity: number;
  temperature: number;
  color: string;
  radius: number;
  phase: number;
  size: number;
  fact: string;
};

// Rounded educational values from NASA's NSSDCA Planetary Fact Sheet.
// Distance is mean distance to the Sun in million km; period is Earth days.
export const planets: Planet[] = [
  {
    id: 'mercury',
    name: 'Mercury',
    kind: 'Terrestrial',
    tagline: 'Small world. Extreme personality.',
    description:
      'A cratered world that races around the Sun in just 88 Earth days. With almost no atmosphere to hold heat, its days and nights are worlds apart.',
    diameter: 4879,
    distance: 57.9,
    period: 88,
    gravity: 3.7,
    temperature: 167,
    color: '#b4aaa0',
    radius: 65,
    phase: 150,
    size: 10,
    fact: 'Mercury completes three rotations for every two orbits around the Sun.',
  },
  {
    id: 'venus',
    name: 'Venus',
    kind: 'Terrestrial',
    tagline: 'Beautiful from a safe distance.',
    description:
      'Beneath its bright cloud cover lies a rocky world with a crushing atmosphere. A powerful greenhouse effect makes Venus hotter than Mercury.',
    diameter: 12104,
    distance: 108.2,
    period: 224.7,
    gravity: 8.9,
    temperature: 464,
    color: '#d8b57e',
    radius: 105,
    phase: 275,
    size: 16,
    fact: 'Venus rotates in the opposite direction to most planets.',
  },
  {
    id: 'earth',
    name: 'Earth',
    kind: 'Terrestrial',
    tagline: 'Our one, extraordinary home.',
    description:
      'An ocean world wrapped in a thin blue atmosphere. Earth is the only place we know where liquid water and life thrive on the surface.',
    diameter: 12756,
    distance: 149.6,
    period: 365.2,
    gravity: 9.8,
    temperature: 15,
    color: '#82b5ce',
    radius: 155,
    phase: 320,
    size: 19,
    fact: 'Sunlight takes about eight minutes to travel from the Sun to Earth.',
  },
  {
    id: 'mars',
    name: 'Mars',
    kind: 'Terrestrial',
    tagline: 'The next chapter of curiosity.',
    description:
      'A rusty desert with giant volcanoes, deep canyons, and evidence of ancient rivers. The red planet holds clues to a wetter past.',
    diameter: 6792,
    distance: 228,
    period: 687,
    gravity: 3.7,
    temperature: -65,
    color: '#d88268',
    radius: 205,
    phase: 95,
    size: 14,
    fact: 'Olympus Mons on Mars is the largest volcano in the solar system.',
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    kind: 'Gas giant',
    tagline: 'A world that thinks in superlatives.',
    description:
      'A giant of swirling clouds and powerful storms. Jupiter contains more than twice the mass of all the other planets combined.',
    diameter: 142984,
    distance: 778.5,
    period: 4331,
    gravity: 23.1,
    temperature: -110,
    color: '#d4b396',
    radius: 270,
    phase: 208,
    size: 38,
    fact: 'Jupiter has the shortest day of any planet: roughly ten hours.',
  },
  {
    id: 'saturn',
    name: 'Saturn',
    kind: 'Gas giant',
    tagline: 'The solar system’s quiet showstopper.',
    description:
      'An airy giant surrounded by countless pieces of ice and rock. Saturn’s spectacular rings turn a distant world into an unmistakable icon.',
    diameter: 120536,
    distance: 1432,
    period: 10747,
    gravity: 9,
    temperature: -140,
    color: '#d7bd92',
    radius: 335,
    phase: 330,
    size: 33,
    fact: 'Saturn’s average density is lower than the density of water.',
  },
  {
    id: 'uranus',
    name: 'Uranus',
    kind: 'Ice giant',
    tagline: 'A different way to see the world.',
    description:
      'A pale blue ice giant that rolls around the Sun on its side. Its unusual tilt gives it some of the most extreme seasons in the solar system.',
    diameter: 51118,
    distance: 2867,
    period: 30589,
    gravity: 8.7,
    temperature: -195,
    color: '#9dcece',
    radius: 400,
    phase: 155,
    size: 25,
    fact: 'Uranus is tilted by about 98 degrees, almost onto its side.',
  },
  {
    id: 'neptune',
    name: 'Neptune',
    kind: 'Ice giant',
    tagline: 'At the edge of the familiar.',
    description:
      'Dark, cold, and swept by supersonic winds. This distant blue giant takes nearly 165 Earth years to complete a single trip around the Sun.',
    diameter: 49528,
    distance: 4515,
    period: 59800,
    gravity: 11,
    temperature: -200,
    color: '#7293d7',
    radius: 465,
    phase: 25,
    size: 25,
    fact: 'Neptune was found through mathematical predictions before it was observed.',
  },
];

export function orbitalPosition(planet: Planet, days: number) {
  const angle = ((planet.phase + (days / planet.period) * 360) * Math.PI) / 180;
  return {
    x: 500 + Math.cos(angle) * planet.radius,
    y: 325 + Math.sin(angle) * planet.radius * 0.59,
  };
}
export function formatPeriod(days: number) {
  return days < 1000
    ? `${days.toLocaleString('en-US')} days`
    : `${(days / 365.25).toFixed(1)} years`;
}
export function formatDistance(millionKm: number) {
  return millionKm >= 1000
    ? `${(millionKm / 1000).toFixed(2)}B`
    : `${millionKm.toLocaleString('en-US')}M`;
}
export const FACT_SOURCE = 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/';
