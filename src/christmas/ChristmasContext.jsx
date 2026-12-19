import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  DEFAULT_CHRISTMAS_CONFIG,
  evaluateChristmasActive,
  fetchRuntimeChristmasConfig,
} from './config.js'
import './christmas.css'

const ChristmasThemeContext = createContext({
  isActive: false,
  reducedMotion: false,
  isMobile: false,
  isLowPower: false,
  isTabActive: true,
  config: DEFAULT_CHRISTMAS_CONFIG,
})

function detectReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function detectMobile() {
  if (typeof window === 'undefined') return false
  return window.innerWidth < 768
}

function detectLowPower() {
  if (typeof navigator === 'undefined') return false
  const cores = navigator.hardwareConcurrency || 8
  const mem = navigator.deviceMemory || 8
  return cores <= 4 || mem <= 4
}

export function ChristmasThemeProvider({ children }) {
  const [config, setConfig] = useState(DEFAULT_CHRISTMAS_CONFIG)
  const [isActive, setIsActive] = useState(() => evaluateChristmasActive(DEFAULT_CHRISTMAS_CONFIG))
  const [reducedMotion, setReducedMotion] = useState(detectReducedMotion)
  const [isMobile, setIsMobile] = useState(detectMobile)
  const [isTabActive, setIsTabActive] = useState(
    () => (typeof document === 'undefined' ? true : document.visibilityState !== 'hidden'),
  )
  const [isLowPower] = useState(detectLowPower)

  // Fetch runtime config from /christmas-theme.json (enables instant disable without rebuild)
  useEffect(() => {
    let alive = true
    fetchRuntimeChristmasConfig().then((nextConfig) => {
      if (!alive) return
      setConfig(nextConfig)
      setIsActive(evaluateChristmasActive(nextConfig))
    })
    return () => {
      alive = false
    }
  }, [])

  // Periodic schedule check (every 60s) for automatic activation & expiration
  useEffect(() => {
    const check = () => setIsActive(evaluateChristmasActive(config))
    check()
    const timer = window.setInterval(check, 60_000)
    return () => window.clearInterval(timer)
  }, [config])

  // Apply or completely remove the scoped data attribute on <html>
  useEffect(() => {
    const root = document.documentElement
    if (isActive) {
      root.setAttribute('data-theme', 'christmas')
    } else {
      root.removeAttribute('data-theme')
    }
    return () => {
      root.removeAttribute('data-theme')
    }
  }, [isActive])

  // Track reduced motion preference dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e) => setReducedMotion(e.matches)
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  // Track viewport width for mobile density scaling
  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const onResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Pause animations when tab is inactive
  useEffect(() => {
    if (typeof document === 'undefined') return undefined
    const onVisibility = () => setIsTabActive(document.visibilityState !== 'hidden')
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const value = useMemo(
    () => ({
      isActive,
      reducedMotion,
      isMobile,
      isLowPower,
      isTabActive,
      config,
    }),
    [isActive, reducedMotion, isMobile, isLowPower, isTabActive, config],
  )

  return <ChristmasThemeContext.Provider value={value}>{children}</ChristmasThemeContext.Provider>
}

export function useChristmasTheme() {
  return useContext(ChristmasThemeContext)
}
