// Curated flagship work index (6 core systems & products).
import keepframe from './projects/keepframe.js';
import binanceSquare from './projects/binance-square.js';
import videoAutomation from './projects/video-automation.js';
import lumenReader from './projects/lumen-reader.js';
import bdsPhamLand from './projects/bds-phamland.js';
import quitz from './projects/quitz.js';

export const work = [
  keepframe,
  binanceSquare,
  videoAutomation,
  lumenReader,
  bdsPhamLand,
  quitz,
];

export const workBySlug = (slug) => work.find((item) => item.slug === slug);
