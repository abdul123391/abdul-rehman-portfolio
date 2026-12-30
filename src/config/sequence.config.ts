import type { SequenceConfig } from '../types/sequence'
import { PORTFOLIO_DATA } from '../data/portfolio'

/**
 * ============================================================================
 *  CENTRAL SEQUENCE CONFIGURATION
 *  Animation parameters are preserved exactly as configured.
 *  Portfolio overlay text is pulled from src/data/portfolio.ts.
 * ============================================================================
 */
export const SEQUENCE_CONFIG: SequenceConfig = {
  // Automatically scans /public/frames/ at build & dev time and sorts numerically.
  autoDetectFrames: true,

  // Folder inside /public/ containing the image frames
  frameDirectory: '/frames',

  // --- Optional manual overrides (keep `null` to auto-detect) ---
  totalFrames: null,
  filenamePrefix: null,
  extension: null,
  numberPadding: null,
  startIndex: null,

  // --- Scroll & Playback Tuning (preserved unchanged) ---
  scrollDistanceVh: 360,
  scalingMode: 'contain',
  smoothness: 0.14,
  blendAdjacentFrames: true,
  backdropColor: '#070101',

  // --- Editorial Identity ---
  brandName: PORTFOLIO_DATA.personal.shortMark,
  studyTitle: 'Engineering Portfolio',
  studySubtitle: PORTFOLIO_DATA.personal.roleTitle,

  // --- Scroll-Synced Portfolio Overlays ---
  // Positioned in verified negative space so the portrait remains unobstructed.
  overlays: [
    {
      id: 'hero-intro',
      index: '01',
      eyebrow: PORTFOLIO_DATA.hero.eyebrow,
      headline: PORTFOLIO_DATA.hero.name,
      subtitle: PORTFOLIO_DATA.hero.subtitle,
      description: PORTFOLIO_DATA.hero.supportingText,
      ctas: [
        { label: 'Explore My Work', href: '#projects', variant: 'primary' },
        { label: 'Contact Me', href: '#contact', variant: 'secondary' },
      ],
      range: {
        fadeInStart: 0.0,
        fullStart: 0.0,
        fullEnd: 0.2,
        fadeOutEnd: 0.3,
      },
      placement: 'right-center',
      isHero: true,
    },
    {
      id: 'engineering-focus',
      index: '02',
      eyebrow: 'ENGINEERING • SYSTEMS • AI',
      headline: 'Turning concepts into',
      headlineAccent: 'systems.',
      description:
        'Electrical power modelling, embedded hardware prototypes, automation fundamentals and applied machine learning.',
      range: {
        fadeInStart: 0.36,
        fullStart: 0.44,
        fullEnd: 0.56,
        fadeOutEnd: 0.66,
      },
      placement: 'left-center',
    },
    {
      id: 'digital-direction',
      index: '03',
      eyebrow: 'INDUSTRIAL DIRECTION • DIGITAL',
      headline: 'Hardware precision,',
      headlineAccent: 'digital craft.',
      description:
        'From VitaGuard AI wearable development to Shopify storefronts and modern web platforms. Scroll on to explore the complete portfolio.',
      range: {
        fadeInStart: 0.72,
        fullStart: 0.8,
        fullEnd: 0.94,
        fadeOutEnd: 1.0,
      },
      placement: 'bottom-split',
    },
  ],
}
