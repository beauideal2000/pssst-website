// One place for everything that changes per flavour.
// price: set a number (in euros) to show prices and totals; null hides them.
export const flavors = [
  { id: 'mint',   slug: 'arctic-mint',  name: 'Arctic Mint',  moment: 'Wake Up',     line: 'Not a morning person?',        photo: 'wake-up',     color: '#9ac5de', ink: '#0b1b4f', dot: '#f4ecdd', price: null },
  { id: 'yuzu',   slug: 'yuzu-lime',    name: 'Yuzu Lime',    moment: 'Lock In',     line: 'Less scrolling. More doing.',  photo: 'lock-in',     color: '#d6cc0a', ink: '#10300c', dot: '#f4ecdd', price: null },
  { id: 'orange', slug: 'blood-orange', name: 'Blood Orange', moment: 'Daily',       line: 'Good habits. Bad intentions.', photo: 'daily',       color: '#c4140c', ink: '#f4ecdd', dot: '#f4ecdd', price: null },
  { id: 'peach',  slug: 'white-peach',  name: 'White Peach',  moment: 'After Hours', line: 'The night is young.',          photo: 'after-hours', color: '#f2a69d', ink: '#560a12', dot: '#f4ecdd', price: null },
  { id: 'cherry', slug: 'black-cherry', name: 'Black Cherry', moment: 'Good Night',  line: 'Do not disturb.',              photo: 'good-night',  color: '#6e0b33', ink: '#f9a8b6', dot: '#f9a8b6', price: null },
];

export const box = { id: 'box', name: 'The box', detail: 'All five flavours', color: '#6e0f1e', price: null };

export const product = { name: 'Vitamin Mist', size: '50 ml' };
