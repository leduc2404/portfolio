// Work index.
//
// To add a project:
//   1. Copy an existing file in src/data/projects/ and change its fields.
//   2. Import it below and add it to the `work` array.
//   3. Run `npm run check:data` to verify vi/en parity, links and entry shape.
//
// Every entry is a case note: context, technical constraints, engineering
// decisions and limits. Keep claims narrow and verifiable.
import binanceSquare from './projects/binance-square.js';
import orbitOkx from './projects/orbit-okx.js';
import videoAutomation from './projects/video-automation.js';
import bdsPhamLand from './projects/bds-phamland.js';
import affiliateShop from './projects/affiliate-shop.js';
import geminiImageStudio from './projects/gemini-image-studio.js';
import binanceProfileMonitor from './projects/binance-profile-extractor.js';
import blogContentExtractor from './projects/blog-content-extractor.js';
import reportBuilder from './projects/report-builder.js';
import confesso from './projects/confesso.js';
import hoctap from './projects/hoctap.js';
import lumenReader from './projects/lumen-reader.js';
import taskPlanner from './projects/task-planner.js';
import yeuthuong from './projects/yeuthuong.js';

export const work = [
  binanceSquare,
  orbitOkx,
  videoAutomation,
  bdsPhamLand,
  affiliateShop,
  geminiImageStudio,
  binanceProfileMonitor,
  blogContentExtractor,
  reportBuilder,
  confesso,
  hoctap,
  lumenReader,
  taskPlanner,
  yeuthuong,
];

export const workBySlug = (slug) => work.find((item) => item.slug === slug);
