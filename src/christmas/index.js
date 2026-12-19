export {
  CHRISTMAS_THEME_ENABLED,
  CHRISTMAS_THEME_START,
  CHRISTMAS_THEME_END,
  CHRISTMAS_THEME_TIMEZONE,
  DEFAULT_CHRISTMAS_CONFIG,
  isWithinChristmasWindow,
  evaluateChristmasActive,
  fetchRuntimeChristmasConfig,
} from './config.js'

export { ChristmasThemeProvider, useChristmasTheme } from './ChristmasContext.jsx'
export { default as ChristmasOverlay } from './ChristmasOverlay.jsx'
export { HeroChristmasBackdrop, HeroChristmasGreeting } from './HeroChristmasLayer.jsx'
export { HeaderLogoAccent, HeaderChristmasLights } from './HeaderChristmasLayer.jsx'
export { default as FooterChristmasLayer } from './FooterChristmasLayer.jsx'
export { default as CTAChristmasLayer } from './CTAChristmasLayer.jsx'
export { default as SantaSleigh } from './SantaSleigh.jsx'
