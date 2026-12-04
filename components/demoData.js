export const PHONE_NUMBER = '+923080162487';
export const TIMER_DURATION_MS = 24 * 60 * 60 * 1000;

export const sampleChats = [
  {
    initials: 'SK',
    name: 'Sana K.',
    preview: 'Made it home, talk soon!',
    time: '10:42',
    unread: '2',
    color: '#A94E5D',
  },
  {
    initials: 'HA',
    name: 'Hamza A.',
    preview: 'That playlist is so good',
    time: '09:18',
    unread: '',
    color: '#566D8B',
  },
  {
    initials: 'Fam',
    name: 'Family group',
    preview: 'Ammi: See you all on Sunday',
    time: 'Yesterday',
    unread: '',
    color: '#8A7047',
  },
];

export const sampleGallery = [
  {
    title: 'Last light',
    detail: 'A quiet evening',
    source: require('../assets/gallery-sunset.png'),
  },
  {
    title: 'Coffee break',
    detail: 'Sunday morning',
    source: require('../assets/gallery-coffee.png'),
  },
  {
    title: 'Garden notes',
    detail: 'A little color',
    source: require('../assets/gallery-garden.png'),
  },
  {
    title: 'By the coast',
    detail: 'Somewhere calm',
    source: require('../assets/gallery-coast.png'),
  },
];

export function formatRemainingTime(milliseconds) {
  const totalSeconds = Math.ceil(Math.max(0, milliseconds) / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds].map((part) => String(part).padStart(2, '0')).join(':');
}

export function formatUnlockDetail(milliseconds) {
  return `Available when the 24-hour demo timer ends · ${formatRemainingTime(milliseconds)} remaining`;
}
