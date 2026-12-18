export const ELEMENTS = {
  ASTRA: { name: 'Astra', mark: '✦', color: '#ffc86b', soft: 'rgba(255, 200, 107, 0.2)' },
  NACRE: { name: 'Nacre', mark: '◌', color: '#67d8e9', soft: 'rgba(103, 216, 233, 0.2)' },
  VERDANT: { name: 'Verdant', mark: '❋', color: '#9de48b', soft: 'rgba(157, 228, 139, 0.2)' },
};

export const CARDS = [
  { id: 'astra-comet', name: 'Comet Coil', element: 'ASTRA', cost: 2, force: 7, text: 'Surge +2 when ahead', icon: '☄' },
  { id: 'astra-lens', name: 'Solar Lens', element: 'ASTRA', cost: 1, force: 4, text: 'Draw a bright line', icon: '◈' },
  { id: 'astra-bell', name: 'Dawn Bell', element: 'ASTRA', cost: 3, force: 6, text: 'Restore 1 life', icon: '♢' },
  { id: 'astra-rail', name: 'Star Rail', element: 'ASTRA', cost: 4, force: 8, text: 'Heavy, but certain', icon: '╱' },
  { id: 'nacre-moon', name: 'Moon Relay', element: 'NACRE', cost: 2, force: 6, text: 'Shield the next loss', icon: '☾' },
  { id: 'nacre-shell', name: 'Quiet Shell', element: 'NACRE', cost: 1, force: 3, text: 'Reflect 1 damage', icon: '◒' },
  { id: 'nacre-ripple', name: 'Ripple Code', element: 'NACRE', cost: 3, force: 7, text: 'Gain +1 on even rounds', icon: '≈' },
  { id: 'nacre-veil', name: 'Blue Veil', element: 'NACRE', cost: 4, force: 8, text: 'Unreadable by design', icon: '∿' },
  { id: 'verdant-bloom', name: 'Bloom Key', element: 'VERDANT', cost: 2, force: 6, text: 'Heal 2 if trailing', icon: '✿' },
  { id: 'verdant-root', name: 'Root Signal', element: 'VERDANT', cost: 1, force: 4, text: 'Anchor a tie', icon: '⌁' },
  { id: 'verdant-moss', name: 'Moss Circuit', element: 'VERDANT', cost: 3, force: 7, text: 'Steal 1 from a lead', icon: '❖' },
  { id: 'verdant-grove', name: 'Grove Gate', element: 'VERDANT', cost: 4, force: 9, text: 'A patient finisher', icon: '⌂' },
];

export const ELEMENT_BEATS = {
  ASTRA: 'VERDANT',
  NACRE: 'ASTRA',
  VERDANT: 'NACRE',
};

export const ROUND_NAMES = ['First Current', 'Crosswind', 'Low Lantern', 'Moonwake', 'Last Signal'];

export function cardById(id) {
  return CARDS.find((card) => card.id === id) ?? CARDS[0];
}

export function createDeck() {
  return CARDS.map((card) => ({ ...card }));
}

