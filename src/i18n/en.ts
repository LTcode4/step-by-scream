import type { Messages } from './zh';

const en: Messages = {
  meta: {
    title: 'Step by Scream',
    description: 'Carry your lantern up the endless Halloween spiral staircase',
  },
  common: {
    home: 'Home',
    start: 'START',
    switchLang: '中文',
  },
  notify: {
    newContent: 'A new version is available. Reload to update.',
    reload: 'Reload',
  },
  home: {
    unsupported: 'This browser does not support WebGL2. Please update or try another browser.',
    tagline: 'Lantern in hand, climb step by step…',
  },
  character: {
    eyebrow: 'WHO DARES TO CLIMB',
    title: 'Choose Your Hero',
    boy: 'Boy',
    girl: 'Girl',
    go: 'GO',
    pick: 'Pick a hero',
    back: '‹ Back',
  },
  game: {
    loading: 'Loading…',
    tapToStart: 'TAP TO START',
    jump: 'Jump',
    tutorial: 'Tutorial',
    tutorialMode: 'Tutorial mode',
    qualityLowered: (tier: string) => `Low performance detected — graphics set to ${tier}`,
    tiers: { high: 'High', mid: 'Medium', low: 'Low' },
    webglError:
      'This device cannot start 3D rendering (WebGL2 required). Please update your browser and try again.',
  },
  tutorial: {
    skip: 'Skip ›',
    steps: {
      tap: 'Tap to climb',
      swipeUp: 'Swipe to rush up',
      swipeDown: 'Swipe to step back',
      pumpkin: 'Pumpkin incoming!',
      ghost: "Don't touch",
      rules: 'Either hits zero — game over',
      score: 'Scoring',
    },
    jumpNow: 'Jump now!',
    ghostGone: 'Ghost is gone — go!',
    grabCandy: 'Grab the candy!',
    perStep: 'Each step',
    candy: 'Candy',
    points: (n: number) => `+${n} pts`,
    ready: 'Ready?',
  },
  result: {
    lanternOut: 'Your lantern went out…',
    scared: 'Scared to death!',
    ranks: [
      'Lord of the Scream',
      'Midnight Ghost Hunter',
      'Brave Night Walker',
      'Little Lantern Explorer',
      'Scaredy Pumpkin Head',
    ],
    stats: {
      steps: 'Steps',
      candies: 'Candy',
      ghosts: 'Ghosts',
      pumpkins: 'Pumpkins',
      time: 'Time',
    },
    retry: 'Play again',
    moreGames: 'More games',
    share: 'Share',
    shareScore: (score: number) => `I scored ${score} in Step by Scream!`,
    shareRank: (rank: string) => `👻 Title: ${rank}`,
    shareLandmark: (name: string, steps: number) =>
      `🏅 Height achievement: climbed as high as ${name} (${steps} steps)`,
    shareSteps: (steps: number) => `🎃 Climbed ${steps} steps`,
    shareInvite: 'Come play and see how high you can climb 🦇',
    awesome: 'Awesome!',
  },
  landmark: {
    before: 'You reached the height of ',
    after: '',
    places: {
      burj: { name: 'Burj Khalifa, Dubai', prefix: "the world's tallest building:" },
      skytree: { name: 'Tokyo Skytree' },
      taipei101: { name: 'Taipei 101' },
      eiffel: { name: 'Eiffel Tower, Paris' },
      pyramid: { name: 'Great Pyramid of Giza' },
      liberty: { name: 'Statue of Liberty, New York' },
      pisa: { name: 'Leaning Tower of Pisa' },
    },
  },
  rotate: 'Please rotate to portrait',
  notFound: "Lost… this floor doesn't exist",
};

export default en;
