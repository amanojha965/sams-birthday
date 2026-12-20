/**
 * Centralized content & photo manifest for Billi's Birthday Experience.
 * Edit photo paths, captions, letters, or poems here without touching UI components.
 */

export const INTRO_CONTENT = {
  badge: 'From Aman • For Sam',
  greeting: 'Hey Billi! 🐱',
  lead: 'I made a little something for you...',
  ctaLabel: 'Open Your Surprise ✨',
  subtitle: 'Warning: May contain excessive cuteness.',
};

export const REVEAL_CONTENT = {
  badge: 'A Birthday Keepsake • From Aman to Sam',
  heading: 'Happiest Birthday, Sam! ❤️',
  supporting: 'Today is all about you, your smile, and all the happiness you deserve.',
  secondary: 'Another year of being effortlessly adorable.',
  ctaLabel: "Let's Make This Special →",
};

export const GALLERY_CONTENT = {
  eyebrow: 'Scrapbook Moments',
  heading: 'A Little Collection of You 📸',
  subheading: 'A few favorite snapshots tucked into Polaroids — each one effortlessly bright.',
  photos: [
    {
      id: 'sam-01',
      src: '/images/sam-01.jpg',
      alt: 'Sam smiling beside birthday balloons and candles',
      caption: 'The birthday girl deserves her own gallery.',
      tag: 'Birthday Glow',
      sticker: '🎂',
      rotation: -3.2,
      objectPosition: '50% 42%',
    },
    {
      id: 'sam-02',
      src: '/images/sam-02.jpg',
      alt: 'Sam smiling warmly outdoors in a deep blue embroidered outfit',
      caption: "A little too photogenic, aren't we?",
      tag: 'Golden Hour',
      sticker: '✨',
      rotation: 2.6,
      objectPosition: '50% 38%',
    },
    {
      id: 'sam-03',
      src: '/images/sam-03.jpg',
      alt: 'Sam smiling softly beneath autumn leaves',
      caption: 'Main character energy.',
      tag: 'Autumn Breeze',
      sticker: '🍂',
      rotation: -2.1,
      objectPosition: '50% 54%',
    },
    {
      id: 'sam-04',
      src: '/images/sam-04.jpg',
      alt: 'Sam in a bright patterned saree surrounded by sunshine and greenery',
      caption: 'Someone clearly knows how to steal the spotlight.',
      tag: 'Pure Grace',
      sticker: '🌷',
      rotation: 3.4,
      objectPosition: '50% 35%',
    },
    {
      id: 'sam-05',
      src: '/images/sam-05.jpg',
      alt: 'Sam with a gentle smile in sunlight',
      caption: 'Too much cuteness in one frame.',
      tag: 'Soft Smile',
      sticker: '🩷',
      rotation: -2.8,
      objectPosition: '50% 48%',
    },
    {
      id: 'sam-06',
      src: '/images/sam-06.jpg',
      alt: 'Fluffy white cat with a pink collar',
      caption: 'Strong competition, yet Sam still wins. 🐱',
      tag: 'Billi Vibes',
      sticker: '🐾',
      rotation: 2.2,
      objectPosition: '50% 46%',
    },
  ],
};

export const LETTER_CONTENT = {
  eyebrow: 'Written Slowly, Meant Warmly',
  heading: 'Something I Wanted You to Know 💌',
  paragraphs: [
    'Hey Billi! ❤️',
    'First of all, the happiest birthday to you, Sam!',
    "It's funny how we first met through a group chat, and somehow, those occasional conversations became something I genuinely look forward to.",
    "We don't talk every day, and sometimes there are gaps between our conversations, but honestly, I really enjoy every little conversation we have.",
    "I initially thought you were cute, but after talking to you, I started liking your nature too. There's something genuinely sweet about the way you are.",
    "I don't really know what I want or where things might go, and I'm not trying to figure that out today.",
    'I just hope we keep this friendship going, keep having our random conversations, share laughs, and stay the way we are.',
    "And Billi, please stop being this cute. You're making it unnecessarily difficult for some people to act normal. 😂",
    'I hope this year brings you endless happiness, success, beautiful memories, and countless reasons to smile.',
    'Stay happy, stay amazing, and never lose that lovely personality of yours.',
    'Once again, happiest birthday, Sam! ❤️',
  ],
  signatureLead: 'With a little extra affection,',
  signatureName: 'Aman 🐱',
};

export const POETRY_CONTENT = {
  eyebrow: 'Three Short Verses',
  heading: 'A Few Lines, Just for You 🌷',
  subheading: 'Nothing too serious — just a few quiet thoughts tucked into verse.',
  poems: [
    {
      id: 'poem-1',
      label: 'Verse I',
      accent: 'rose',
      badge: '💬',
      lines: [
        "Some conversations don't need a reason,",
        'Some smiles can brighten any season.',
        "I don't know what you think of me,",
        'But I hope we keep talking endlessly.',
      ],
    },
    {
      id: 'poem-2',
      label: 'Verse II',
      accent: 'lavender',
      badge: '☀️',
      lines: [
        "You're a little sunshine on an ordinary day,",
        'A lovely little distraction in the sweetest way.',
        'I may not know where these conversations go,',
        'But talking to you is something I enjoy more than you know.',
      ],
    },
    {
      id: 'poem-3',
      label: 'Verse III',
      accent: 'gold',
      badge: '🐱',
      lines: [
        'They say cats are cute, but I beg to disagree,',
        'Because someone named Sam is stealing all the mystery.',
        'A little charm, a little grace,',
        'And an absolutely unforgettable face.',
      ],
    },
  ],
};

export const CAKE_CONTENT = {
  eyebrow: 'Birthday Tradition',
  heading: 'One Wish, Just for You! 🎂',
  instruction: 'Close your eyes, make a wish, and blow out the candles!',
  buttonLabel: 'Blow the Candles ✨',
  relightLabel: 'Light the Candles Again',
  wishReveal: 'May every little wish of yours find its way to you. ❤️',
  wishSubtext: 'May this next chapter bring you quiet mornings, big laughs, and reasons to smile effortlessly.',
};

export const ENVELOPE_CONTENT = {
  eyebrow: 'Before You Go',
  heading: 'Wait... One Last Thing 💌',
  prompt: 'There is one tiny note waiting inside this seal.',
  buttonLabel: 'Open Your Little Letter',
  closeLabel: 'Fold Note Back',
  paragraphs: [
    'Sam,',
    "I don't know what the future holds, but I'm genuinely glad we met.",
    'Sometimes, the simplest connections turn into the nicest little parts of our days.',
    "I don't expect anything from you. I just hope we keep this friendship alive, keep laughing, and never run out of random things to talk about.",
    'Keep smiling, Billi. The world needs a little more of your sunshine.',
    'Happy Birthday once again! ❤️',
  ],
  signature: "From Aman — someone who's really glad to know you.",
};

export const FOOTER_CONTENT = {
  note: 'Made with warmth by Aman, for Sam 🐱',
  backToTop: 'Back to Top',
};

export const AUDIO_CONFIG = {
  src: '/audio/birthday-music.mp3',
  trackTitle: 'Warm Birthday Waltz',
  defaultVolume: 0.42,
};
