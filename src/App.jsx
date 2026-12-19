import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  Moon,
  Sun,
  Activity,
  Target,
  ChevronRight,
  TrendingUp,
  Menu,
  X,
  Heart,
  Brain,
  Zap,
  Moon as MoonIcon,
  Utensils,
  Watch,
  BarChart3,
  Sparkles,
  Shield,
  Layers,
  Compass,
  CheckCircle2,
  Sliders,
  RefreshCw,
  Cpu,
  Flame,
  Scale,
  Gauge,
  Radio,
  Orbit,
  Database,
  Filter,
  HeartPulse,
  Clock,
  ListChecks,
  Wind,
  Droplets,
  Thermometer,
  Smile,
  Coffee,
  AlertCircle
} from 'lucide-react';
import './index.css';

// ---- Error Boundary ----
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error('React Error:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '2rem', color: '#ff4d4f', background: '#0a0a0f', minHeight: '100vh', fontFamily: 'monospace' }}>
          <h2>Component Error Encountered</h2>
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: '0.85rem', color: '#aaa', marginTop: '1rem' }}>
            {String(this.state.error?.stack || this.state.error)}
          </pre>
          <button
            onClick={() => window.location.reload()}
            style={{ marginTop: '1.5rem', padding: '0.6rem 1.2rem', background: '#E11D48', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
          >
            Reload Experience
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ---- Media Query Hook ----
const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  );
  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) setMatches(media.matches);
    const listener = () => setMatches(media.matches);
    window.addEventListener('resize', listener);
    return () => window.removeEventListener('resize', listener);
  }, [matches, query]);
  return matches;
};

// ---- Reveal Animation Wrapper (Cinema Focus-Pull Dissolve) ----
const Reveal = ({ children, delay = 0, className = '', style = {} }) => (
  <motion.div
    initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.6, delay: Math.min(delay, 0.25), ease: [0.22, 1, 0.36, 1] }}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);

// ---- Director's Scroll Film Progress Line ----
const ScrollCinemaProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        transformOrigin: '0% 50%',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        background: 'linear-gradient(90deg, rgba(225, 29, 72, 0.9) 0%, rgba(255, 255, 255, 0.95) 100%)',
        boxShadow: '0 0 12px rgba(225, 29, 72, 0.65)',
        zIndex: 120,
        pointerEvents: 'none'
      }}
    />
  );
};

// ---- Immersive Cinematic Video-Style Motion Backdrop ----
const CinematicBackdrop = ({
  image = '/images/yuguyu_wearable_hero.jpg',
  bgBase = 'var(--bg-primary)',
  variant = 'default',
  altMotion = false,
  showHalo = false
}) => {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas || typeof window === 'undefined') return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isNarrow = window.innerWidth <= 768;
    let rafId = null;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const moteCount = isNarrow ? 10 : variant === 'subtle' ? 14 : 24;
    const motes = Array.from({ length: moteCount }, (_, idx) => ({
      x: (idx * 0.6180339) % 1,
      y: (idx * 0.381966) % 1,
      r: 0.9 + (idx % 4) * 0.75,
      speedY: 0.008 + (idx % 5) * 0.004,
      speedX: ((idx % 3) - 1) * 0.004,
      phase: idx * 1.1,
      isAccent: idx % 7 === 0
    }));

    const resize = () => {
      const rect = root.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(240, Math.floor(rect.height));
      const dpr = isNarrow ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(root);
    } else {
      window.addEventListener('resize', resize);
    }

    let intersectionObserver = null;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.02 }
      );
      intersectionObserver.observe(root);
    }

    const startTime = performance.now();

    const drawFrame = (now) => {
      const t = (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Slow volumetric overhead chiaroscuro sweep inspired by dark cinema reels
      const sweepX = width * (0.5 + 0.14 * Math.sin(t * 0.22));
      const sweepY = height * (variant === 'closing' ? 0.28 : 0.22 + 0.06 * Math.cos(t * 0.18));
      const beamRadius = Math.max(width, height) * (variant === 'hero' ? 0.65 : 0.55);

      const beamGrad = ctx.createRadialGradient(sweepX, sweepY, 10, sweepX, sweepY, beamRadius);
      beamGrad.addColorStop(0, 'rgba(255, 255, 255, 0.11)');
      beamGrad.addColorStop(0.35, 'rgba(225, 29, 72, 0.055)');
      beamGrad.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle floating atmospheric dust motes
      for (let i = 0; i < motes.length; i += 1) {
        const m = motes[i];
        const py = ((m.y - t * m.speedY) % 1 + 1) % 1;
        const px = ((m.x + Math.sin(t * 0.35 + m.phase) * 0.015 + t * m.speedX) % 1 + 1) % 1;
        const pulse = 0.22 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.1 + m.phase));

        ctx.beginPath();
        ctx.arc(px * width, py * height, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.isAccent
          ? `rgba(225, 29, 72, ${(pulse * 0.75).toFixed(3)})`
          : `rgba(255, 255, 255, ${(pulse * 0.55).toFixed(3)})`;
        ctx.fill();
      }
    };

    const tick = (now) => {
      if (isVisible) drawFrame(now);
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (reducedMotion) {
      drawFrame(startTime);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener('resize', resize);
      if (intersectionObserver) intersectionObserver.disconnect();
    };
  }, [variant]);

  const photoClass = [
    'cinematic-photo-layer',
    altMotion ? 'alt' : '',
    variant === 'hero' ? 'hero' : '',
    variant === 'subtle' ? 'subtle' : ''
  ].filter(Boolean).join(' ');

  const shouldRenderHalo = showHalo || variant === 'hero' || variant === 'halo' || variant === 'closing';

  return (
    <div ref={rootRef} className="cinematic-bg-root" aria-hidden="true">
      {/* Slow-Motion Cinema Pan & Zoom Photography Layer */}
      <img src={image} alt="" className={photoClass} />

      {/* Real-Time Atmospheric Light Sweep & Dust Motes */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none'
        }}
      />

      {/* Overhead Halo Light Ring Motif */}
      {shouldRenderHalo && <div className="cinematic-halo-ring" />}

      {/* Anamorphic Optical Flare Sweep */}
      <div className="cinematic-anamorphic-flare" />

      {/* Seamless Dark Edge & Readability Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: variant === 'hero'
            ? `linear-gradient(90deg, rgba(5, 5, 5, 0.78) 0%, rgba(5, 5, 5, 0.48) 48%, rgba(5, 5, 5, 0.28) 100%), linear-gradient(180deg, ${bgBase} 0%, transparent 18%, transparent 72%, ${bgBase} 100%)`
            : `radial-gradient(ellipse at center, transparent 20%, ${bgBase} 92%), linear-gradient(180deg, ${bgBase} 0%, rgba(5, 5, 5, 0.28) 26%, rgba(5, 5, 5, 0.28) 74%, ${bgBase} 100%)`
        }}
      />

      {/* 35mm Subtle Film Grain */}
      <div className="cinematic-film-grain" />
    </div>
  );
};

// =====================================================================
// 1. NAVIGATION
// =====================================================================
const Navbar = ({ isMobile, isLightMode, setIsLightMode, onContactClick, currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home', href: '#/' },
    { id: 'coach', label: 'The Coach', href: '#/coach' },
    { id: 'band', label: 'The Band', href: '#/band' },
    { id: 'telemetry', label: 'Tracked Signals', href: '#/telemetry' },
    { id: 'indices', label: 'Core Insights', href: '#/indices' },
    { id: 'ecosystem', label: 'Yuguyu Games', href: '#/ecosystem' },
  ];

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <nav
        className="nav-blur"
        style={{
          padding: isMobile ? '0.75rem 1rem' : '0.85rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          width: '100%',
          maxWidth: '100vw',
          zIndex: 100,
          transition: 'all 0.3s ease',
          boxShadow: scrolled ? '0 10px 30px rgba(0,0,0,0.5)' : 'none'
        }}
      >
        {/* Brand Logo */}
        <a
          href="#/"
          onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}
          style={{
            fontSize: isMobile ? '1.35rem' : '1.55rem',
            fontWeight: '800',
            fontFamily: 'var(--font-logo)',
            letterSpacing: '-0.04em',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: isMobile ? '6px' : '8px',
            minWidth: 0
          }}
        >
          <span>
            <span style={{ color: 'var(--text-primary)' }}>Yugu</span>
            <span style={{ color: 'var(--accent-red)' }}>yu</span>
          </span>
          <span className="mono-tag" style={{ fontSize: isMobile ? '0.48rem' : '0.6rem', padding: isMobile ? '2px 5px' : '2px 6px', background: 'var(--bg-tertiary)', borderRadius: '4px', border: '1px solid var(--border-light)', whiteSpace: 'nowrap' }}>
            BAND + AI COACH
          </span>
        </a>

        {/* Desktop Nav Links */}
        {!isMobile && (
          <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.id); }}
                  style={{
                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    fontSize: '0.82rem',
                    fontWeight: isActive ? 700 : 500,
                    fontFamily: 'var(--font-heading)',
                    letterSpacing: '-0.01em',
                    transition: 'all 0.2s ease',
                    cursor: 'pointer',
                    padding: '0.42rem 0.75rem',
                    borderRadius: '8px',
                    background: isActive ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                    border: isActive ? '1px solid var(--border-light)' : '1px solid transparent',
                    boxShadow: isActive ? '0 2px 8px rgba(0,0,0,0.25)' : 'none'
                  }}
                  onMouseEnter={e => { if (!isActive) e.target.style.color = 'var(--text-primary)'; }}
                  onMouseLeave={e => { if (!isActive) e.target.style.color = 'var(--text-secondary)'; }}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        )}

        {/* Right CTA & Controls */}
        <div style={{ display: 'flex', gap: isMobile ? '0.5rem' : '0.75rem', alignItems: 'center', flexShrink: 0 }}>
          <button
            onClick={() => setIsLightMode(!isLightMode)}
            aria-label="Toggle theme"
            style={{
              width: isMobile ? '40px' : '38px', height: isMobile ? '40px' : '38px', borderRadius: '50%',
              background: 'var(--glass-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid var(--border-light)', transition: 'all 0.2s ease'
            }}
          >
            {isLightMode ? <Sun size={15} color="var(--text-primary)" /> : <Moon size={15} color="var(--text-primary)" />}
          </button>

          {isMobile ? (
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Open menu"
              style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--glass-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-light)' }}
            >
              {mobileMenuOpen ? <X size={16} color="var(--text-primary)" /> : <Menu size={16} color="var(--text-primary)" />}
            </button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onContactClick}
              className="btn btn-accent"
              style={{ padding: '0.55rem 1.4rem', fontSize: '0.85rem' }}
            >
              Get Early Access
            </motion.button>
          )}
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: 'fixed', top: '60px', left: 0, right: 0, bottom: 0,
              background: 'var(--bg-primary)', zIndex: 99,
              padding: '2rem 1.5rem',
              display: 'flex', flexDirection: 'column', gap: '0.65rem',
              overflowY: 'auto'
            }}
          >
            {navLinks.map((link, i) => {
              const isActive = currentPage === link.id;
              return (
                <motion.a
                  key={link.id}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.id); }}
                  style={{
                    fontSize: '1.15rem', fontWeight: isActive ? 700 : 500, fontFamily: 'var(--font-heading)',
                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    padding: '0.85rem 1rem',
                    borderRadius: '12px',
                    background: isActive ? 'rgba(225, 29, 72, 0.12)' : 'var(--bg-secondary)',
                    border: isActive ? '1px solid var(--accent-red)' : '1px solid var(--border-light)',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                  }}
                >
                  <span>{link.label}</span>
                  <ChevronRight size={16} color={isActive ? 'var(--accent-red)' : 'var(--text-tertiary)'} />
                </motion.a>
              );
            })}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              onClick={() => { setMobileMenuOpen(false); onContactClick(); }}
              className="btn btn-accent"
              style={{ width: '100%', padding: '0.9rem', fontSize: '1rem', marginTop: '0.75rem' }}
            >
              Get Early Access
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// =====================================================================
// BIOMETRIC RADAR CONSOLE (Interactive Multi-Axis Telemetry + Page Nav)
// =====================================================================
const BiometricRadar = ({ isMobile, onNavigate }) => {
  const [activePreset, setActivePreset] = useState(0);

  const presets = [
    {
      pageId: 'coach',
      name: 'The Coach',
      tag: 'COACH',
      values: [0.92, 0.84, 0.78, 0.94, 0.88, 0.96],
      recovery: 'COACH',
      recoveryStatus: 'CONVERSATIONS',
      recoveryColor: '#22c55e',
      secondaryLabel: 'COACH FOCUS ↗',
      secondaryPageId: 'coach',
      hrv: 'Planning',
      hrvDelta: 'AROUND YOU',
      status: 'TALK'
    },
    {
      pageId: 'band',
      name: 'The Band',
      tag: 'BAND',
      values: [0.88, 0.94, 0.90, 0.76, 0.84, 0.90],
      recovery: 'BAND',
      recoveryStatus: 'SCREENLESS',
      recoveryColor: '#22c55e',
      secondaryLabel: 'THE BAND ↗',
      secondaryPageId: 'band',
      hrv: 'Quiet',
      hrvDelta: 'ZERO SCREENS',
      status: 'COMING'
    },
    {
      pageId: 'telemetry',
      name: 'Tracked Signals',
      tag: 'SIGNALS',
      values: [0.90, 0.92, 0.88, 0.86, 0.82, 0.88],
      recovery: 'SIGNALS',
      recoveryStatus: 'BODY DATA',
      recoveryColor: 'var(--accent-orange)',
      secondaryLabel: 'BODY SIGNALS ↗',
      secondaryPageId: 'telemetry',
      hrv: 'Metrics',
      hrvDelta: 'TRACKED FOR YOU',
      status: '7 AREAS'
    },
    {
      pageId: 'indices',
      name: 'Core Insights',
      tag: 'INSIGHTS',
      values: [0.84, 0.88, 0.94, 0.86, 0.92, 0.90],
      recovery: 'INSIGHTS',
      recoveryStatus: 'PATTERNS FOUND',
      recoveryColor: 'var(--accent-orange)',
      secondaryLabel: 'INTELLIGENCE ↗',
      secondaryPageId: 'indices',
      hrv: 'Numbers',
      hrvDelta: 'LEFT TO YUGUYU',
      status: '5 CORES'
    },
    {
      pageId: 'ecosystem',
      name: 'Yuguyu Games',
      tag: 'GAMES',
      values: [0.94, 0.80, 0.86, 0.88, 0.96, 0.92],
      recovery: 'GAMES',
      recoveryStatus: 'FOR COMMUNITY',
      recoveryColor: 'var(--accent-red)',
      secondaryLabel: 'YUGUYU GAMES ↗',
      secondaryPageId: 'ecosystem',
      hrv: 'Community',
      hrvDelta: 'COMING SOON',
      status: 'COMING'
    }
  ];

  const current = presets[activePreset];

  const axes = [
    { label: 'TRAINING', short: 'TRAIN', angle: -Math.PI / 2 },
    { label: 'SLEEP', short: 'SLEEP', angle: -Math.PI / 6 },
    { label: 'RECOVERY', short: 'RECOV', angle: Math.PI / 6 },
    { label: 'NUTRITION', short: 'FUEL', angle: Math.PI / 2 },
    { label: 'GOALS', short: 'GOALS', angle: (5 * Math.PI) / 6 },
    { label: 'ENERGY', short: 'ENERGY', angle: (-5 * Math.PI) / 6 }
  ];

  const cx = 220;
  const cy = 195;
  const maxR = 120;
  const rings = [0.25, 0.5, 0.75, 1.0];

  const polygonPoints = current.values
    .map((val, i) => {
      const angle = axes[i].angle;
      const x = cx + maxR * val * Math.cos(angle);
      const y = cy + maxR * val * Math.sin(angle);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div style={{ position: 'relative' }}>
      {/* The Central Radar Console */}
      <div className="radar-console" style={{ padding: isMobile ? '0.95rem' : '1.25rem', position: 'relative' }}>

        {/* 4 Corner HUD Brackets */}
        <div className="radar-corner-hud" style={{ top: '10px', left: '10px', borderTop: '2px solid var(--accent-red)', borderLeft: '2px solid var(--accent-red)' }} />
        <div className="radar-corner-hud" style={{ top: '10px', right: '10px', borderTop: '2px solid var(--accent-red)', borderRight: '2px solid var(--accent-red)' }} />
        <div className="radar-corner-hud" style={{ bottom: '10px', left: '10px', borderBottom: '2px solid var(--accent-red)', borderLeft: '2px solid var(--accent-red)' }} />
        <div className="radar-corner-hud" style={{ bottom: '10px', right: '10px', borderBottom: '2px solid var(--accent-red)', borderRight: '2px solid var(--accent-red)' }} />

        {/* Top Console Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem', position: 'relative', zIndex: 10, flexWrap: 'wrap', gap: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="pulse-dot" style={{ width: '7px', height: '7px' }} />
            <span className="mono-tag" style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: isMobile ? '0.6rem' : '0.66rem' }}>
              EXPLORE YUGUYU // INTERACTIVE RADAR
            </span>
          </div>
          <div className="mono-tag" style={{ fontSize: isMobile ? '0.56rem' : '0.62rem', color: 'var(--text-tertiary)' }}>
            CLICK TO OPEN PAGE
          </div>
        </div>

        {/* SVG Canvas Stage */}
        <div style={{ position: 'relative', width: '100%', height: isMobile ? '220px' : '265px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="radar-sweep-beam" />
          <div className="radar-ping-ring" />

          <svg
            viewBox="0 0 440 390"
            style={{ width: '100%', height: '100%', overflow: 'visible', position: 'relative', zIndex: 3 }}
          >
            <defs>
              <radialGradient id="radarPolyGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--accent-red)" stopOpacity="0.4" />
                <stop offset="70%" stopColor="var(--accent-crimson)" stopOpacity="0.2" />
                <stop offset="100%" stopColor="var(--accent-purple)" stopOpacity="0.05" />
              </radialGradient>
              <filter id="radarGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {rings.map((rFrac) => (
              <circle
                key={rFrac}
                cx={cx}
                cy={cy}
                r={maxR * rFrac}
                fill="none"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeDasharray={rFrac === 1.0 ? 'none' : '3,4'}
                strokeWidth={rFrac === 1.0 ? '1.5' : '1'}
              />
            ))}

            {rings.map((rFrac) => (
              <text
                key={`label-${rFrac}`}
                x={cx + 6}
                y={cy - maxR * rFrac + 11}
                fill="rgba(255, 255, 255, 0.3)"
                fontSize="8"
                fontFamily="var(--font-mono)"
              >
                {Math.round(rFrac * 100)}%
              </text>
            ))}

            {axes.map((axis) => {
              const endX = cx + maxR * Math.cos(axis.angle);
              const endY = cy + maxR * Math.sin(axis.angle);
              const labelX = cx + (maxR + 24) * Math.cos(axis.angle);
              const labelY = cy + (maxR + 24) * Math.sin(axis.angle);
              return (
                <g key={axis.label}>
                  <line
                    x1={cx}
                    y1={cy}
                    x2={endX}
                    y2={endY}
                    stroke="rgba(255, 255, 255, 0.12)"
                    strokeWidth="1"
                  />
                  <circle
                    cx={endX}
                    cy={endY}
                    r="2"
                    fill="rgba(255, 255, 255, 0.3)"
                  />
                  <text
                    x={labelX}
                    y={labelY + 3}
                    textAnchor="middle"
                    fill="var(--text-secondary)"
                    fontSize={isMobile ? '8' : '9'}
                    fontWeight="600"
                    fontFamily="var(--font-mono)"
                    letterSpacing="0.05em"
                  >
                    {isMobile ? axis.short : axis.label}
                  </text>
                </g>
              );
            })}

            <polygon
              points={polygonPoints}
              fill="url(#radarPolyGrad)"
              stroke="var(--accent-red)"
              strokeWidth="2.5"
              strokeLinejoin="round"
              filter="url(#radarGlow)"
              className="radar-polygon-glow"
              style={{ transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}
            />

            {current.values.map((val, i) => {
              const angle = axes[i].angle;
              const x = cx + maxR * val * Math.cos(angle);
              const y = cy + maxR * val * Math.sin(angle);
              return (
                <g key={i} style={{ transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}>
                  <circle
                    cx={x}
                    cy={y}
                    r="5"
                    fill="var(--accent-red)"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r="9"
                    fill="none"
                    stroke="rgba(225, 29, 72, 0.5)"
                    strokeWidth="1"
                  />
                </g>
              );
            })}

            {/* Clickable Center Hub */}
            <g
              onClick={() => onNavigate?.(current.pageId)}
              style={{ cursor: 'pointer' }}
            >
              <circle cx={cx} cy={cy} r="31" fill="var(--bg-primary)" stroke="rgba(225, 29, 72, 0.45)" strokeWidth="1.5" />
              <text x={cx} y={cy - 2} textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800" fontFamily="var(--font-heading)">
                {current.recovery}
              </text>
              <text x={cx} y={cy + 10} textAnchor="middle" fill="var(--accent-red)" fontSize="6.5" fontWeight="700" fontFamily="var(--font-mono)">
                OPEN ↗
              </text>
            </g>
          </svg>
        </div>

        {/* Bottom Page Navigation Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid var(--border-light)',
          paddingTop: '0.7rem',
          marginTop: '0.2rem',
          position: 'relative',
          zIndex: 10,
          flexWrap: 'wrap',
          gap: '0.45rem'
        }}>
          <span className="mono-tag" style={{ color: 'var(--text-tertiary)', fontSize: '0.62rem' }}>
            PAGES:
          </span>
          <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', justifyContent: isMobile ? 'flex-start' : 'flex-end' }}>
            {presets.map((p, idx) => {
              const isSel = activePreset === idx;
              return (
                <button
                  key={p.pageId}
                  type="button"
                  title={`Go to ${p.name}`}
                  onMouseEnter={() => setActivePreset(idx)}
                  onFocus={() => setActivePreset(idx)}
                  onClick={() => {
                    setActivePreset(idx);
                    onNavigate?.(p.pageId);
                  }}
                  style={{
                    padding: isMobile ? '6px 10px' : '4px 8px',
                    minHeight: isMobile ? '32px' : 'auto',
                    borderRadius: '6px',
                    background: isSel ? 'var(--accent-red)' : 'var(--bg-tertiary)',
                    color: isSel ? '#ffffff' : 'var(--text-secondary)',
                    border: `1px solid ${isSel ? 'var(--accent-crimson)' : 'var(--border-light)'}`,
                    fontSize: isMobile ? '0.68rem' : '0.68rem',
                    fontWeight: 600,
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {p.tag}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Summary Cards placed cleanly below console so they never overlap buttons */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '0.65rem',
        marginTop: '0.75rem'
      }}>
        {/* Card 1: Active Page Link */}
        <motion.button
          type="button"
          onClick={() => onNavigate?.(current.pageId)}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="glass-card"
          style={{
            padding: isMobile ? '0.7rem 0.8rem' : '0.8rem 1rem',
            borderRadius: '14px',
            background: 'rgba(10, 10, 15, 0.88)',
            border: `1px solid ${current.recoveryColor}`,
            display: 'flex',
            alignItems: 'center',
            gap: isMobile ? '8px' : '10px',
            minWidth: 0,
            textAlign: 'left',
            cursor: 'pointer',
            transition: 'border-color 0.35s ease'
          }}
        >
          <div style={{
            width: isMobile ? '30px' : '34px', height: isMobile ? '30px' : '34px', borderRadius: '50%',
            background: 'rgba(34, 197, 94, 0.1)', border: `2px solid ${current.recoveryColor}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
          }}>
            <Heart size={isMobile ? 14 : 16} color={current.recoveryColor} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="mono-tag" style={{ fontSize: isMobile ? '0.56rem' : '0.62rem' }}>OPEN SECTION ↗</div>
            <div style={{ fontSize: isMobile ? '0.86rem' : '0.96rem', fontWeight: 700, color: current.recoveryColor, fontFamily: 'var(--font-heading)', lineHeight: 1.2 }}>
              {current.name}
            </div>
          </div>
        </motion.button>

        {/* Card 2: Dynamic Highlight Link */}
        <motion.button
          type="button"
          onClick={() => onNavigate?.(current.secondaryPageId)}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="glass-card"
          style={{
            padding: isMobile ? '0.7rem 0.8rem' : '0.8rem 1rem',
            borderRadius: '14px',
            background: 'rgba(10, 10, 15, 0.88)',
            border: '1px solid rgba(147, 51, 234, 0.35)',
            display: 'flex',
            alignItems: 'center',
            gap: isMobile ? '8px' : '10px',
            minWidth: 0,
            textAlign: 'left',
            cursor: 'pointer'
          }}
        >
          <div style={{
            width: isMobile ? '30px' : '34px', height: isMobile ? '30px' : '34px', borderRadius: '50%',
            background: 'rgba(147, 51, 234, 0.1)', border: '2px solid var(--accent-purple)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
          }}>
            <Activity size={isMobile ? 14 : 16} color="var(--accent-purple)" />
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="mono-tag" style={{ fontSize: isMobile ? '0.56rem' : '0.62rem' }}>{current.secondaryLabel}</div>
            <div style={{ fontSize: isMobile ? '0.86rem' : '0.96rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)', lineHeight: 1.2 }}>
              {current.hrv}{' '}
              <span style={{ fontSize: isMobile ? '0.6rem' : '0.68rem', color: 'var(--accent-red)', fontWeight: 600, display: isMobile ? 'block' : 'inline' }}>
                {current.hrvDelta}
              </span>
            </div>
          </div>
        </motion.button>
      </div>
    </div>
  );
};

// =====================================================================
// 2. HERO SECTION : Product Led Positioning
// =====================================================================
const HeroSection = ({ isMobile, onCtaClick, onExploreBand, onNavigate }) => {
  return (
    <section
      id="hero"
      style={{
        minHeight: isMobile ? 'auto' : '100vh',
        paddingTop: isMobile ? '5.25rem' : '6rem',
        paddingBottom: isMobile ? '2.5rem' : '2.75rem',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        background: 'var(--bg-primary)'
      }}
    >
      {/* Immersive Hero Cinema Motion Backdrop */}
      <CinematicBackdrop
        image="/images/yuguyu_wearable_hero.jpg"
        bgBase="var(--bg-primary)"
        variant="hero"
        showHalo
      />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? 'minmax(0, 1fr)' : '1.08fr 0.92fr',
          gap: isMobile ? '2rem' : '3rem',
          alignItems: 'center'
        }}>

          {/* Left Narrative - Sized to fit cleanly on one screen */}
          <div style={{ minWidth: 0 }}>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                marginBottom: isMobile ? '0.9rem' : '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span className="label-tag" style={{
                background: 'rgba(225, 29, 72, 0.08)',
                color: 'var(--accent-red)',
                border: '1px solid rgba(225, 29, 72, 0.25)'
              }}>
                <span className="pulse-dot" style={{ marginRight: '6px' }} />
                <span>BUILDING // PERSONAL AI COACH + SCREENLESS BAND + YUGUYU GAMES</span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24, scale: 0.985, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.05, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontSize: isMobile ? 'clamp(1.85rem, 7.2vw, 2.35rem)' : 'clamp(2.15rem, 3.35vw, 3.05rem)',
                marginBottom: isMobile ? '0.95rem' : '1.15rem',
                lineHeight: 1.08,
                filter: 'drop-shadow(0 6px 28px rgba(0, 0, 0, 0.75))'
              }}
            >
              Don't just track and read insights.{' '}
              <span className="text-gradient-accent">
                Put your coach to work.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                fontSize: isMobile ? '0.98rem' : '1.1rem',
                maxWidth: '560px',
                marginBottom: isMobile ? '1.35rem' : '1.6rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.65
              }}
            >
              Meet your personal <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>AI health and fitness coach</strong>. Plan your routine, work towards your goals and leave the tracking to <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Yuguyu</strong>.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              style={{
                display: 'flex',
                flexDirection: isMobile ? 'column' : 'row',
                gap: '0.9rem',
                alignItems: isMobile ? 'stretch' : 'center',
                marginBottom: isMobile ? '1.35rem' : '1.6rem'
              }}
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onCtaClick}
                className="btn btn-accent"
                style={{ padding: '0.9rem 2rem', fontSize: '0.98rem' }}
              >
                Get Early Access <ArrowRight size={17} style={{ marginLeft: '8px' }} />
              </motion.button>

              <button
                type="button"
                onClick={(e) => { e.preventDefault(); if (onExploreBand) onExploreBand(); }}
                className="btn btn-secondary"
                style={{ padding: '0.9rem 1.7rem', fontSize: '0.98rem', textAlign: 'center', cursor: 'pointer' }}
              >
                Explore The Band
              </button>
            </motion.div>

            {/* Athlete Cohort Presence */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.7 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                marginBottom: isMobile ? '1.25rem' : '1.4rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                <img
                  src="/images/athlete_gym_strength.jpg"
                  alt="Strength Athlete in Cohort"
                  style={{ width: isMobile ? '30px' : '34px', height: isMobile ? '30px' : '34px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--bg-primary)' }}
                />
                <img
                  src="/images/athlete_training_run.jpg"
                  alt="Endurance Athlete in Cohort"
                  style={{ width: isMobile ? '30px' : '34px', height: isMobile ? '30px' : '34px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--bg-primary)', marginLeft: '-10px' }}
                />
                <img
                  src="/images/sleep_recovery_rest.jpg"
                  alt="Recovery Athlete in Cohort"
                  style={{ width: isMobile ? '30px' : '34px', height: isMobile ? '30px' : '34px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--bg-primary)', marginLeft: '-10px' }}
                />
                <img
                  src="/images/nutrition_fuel_prep.jpg"
                  alt="Performance Nutritionist in Cohort"
                  style={{ width: isMobile ? '30px' : '34px', height: isMobile ? '30px' : '34px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--bg-primary)', marginLeft: '-10px' }}
                />
              </div>
              <div style={{ fontSize: isMobile ? '0.8rem' : '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.4, minWidth: 0, flex: 1 }}>
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Currently Building:</span> Personal AI coach, screenless band & upcoming Yuguyu Games
              </div>
            </motion.div>

            {/* Fast Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? 'repeat(auto-fit, minmax(110px, 1fr))' : 'repeat(3, 1fr)',
                gap: isMobile ? '0.85rem' : '1rem',
                borderTop: '1px solid var(--border-light)',
                paddingTop: '1.1rem',
                maxWidth: '520px'
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div className="mono-val" style={{ fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  The Coach
                </div>
                <div className="mono-tag" style={{ fontSize: '0.64rem', marginTop: '2px' }}>
                  Talk &amp; Plan
                </div>
              </div>

              <div style={{ minWidth: 0 }}>
                <div className="mono-val" style={{ fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: 700, color: 'var(--accent-red)' }}>
                  The Band
                </div>
                <div className="mono-tag" style={{ fontSize: '0.64rem', marginTop: '2px' }}>
                  Screenless • Coming
                </div>
              </div>

              <div style={{ minWidth: 0 }}>
                <div className="mono-val" style={{ fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Yuguyu Games
                </div>
                <div className="mono-tag" style={{ fontSize: '0.64rem', marginTop: '2px' }}>
                  For The Community • Coming
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive Navigation Radar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative', minWidth: 0 }}
          >
            <BiometricRadar isMobile={isMobile} onNavigate={onNavigate} />
          </motion.div>

        </div>
      </div>
    </section>
  );
};


// =====================================================================
// 3. TELEMETRY STREAM RIBBON
// =====================================================================
const TelemetryRibbon = () => {
  const streamItems = [
    { label: 'THE COACH', val: 'TALK TO YOUR COACH AND SHAPE YOUR PLAN', status: 'BUILDING' },
    { label: 'THE BAND', val: 'QUIETLY WORKING IN THE BACKGROUND', status: 'COMING' },
    { label: 'INTELLIGENCE', val: 'LEAVE THE NUMBERS TO YUGUYU', status: 'BUILDING' },
    { label: 'PERSONALISATION', val: 'LEARNS YOU AND YOUR BODY', status: 'BUILDING' },
    { label: 'YOUR JOURNEY', val: 'WORKOUTS, HABITS AND MILESTONES', status: 'BUILDING' },
    { label: 'YUGUYU GAMES', val: 'DESIGNED FOR THE FITNESS COMMUNITY', status: 'COMING' },
  ];

  return (
    <div style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-light)',
      borderBottom: '1px solid var(--border-light)',
      padding: '0.75rem 0',
      overflow: 'hidden',
      position: 'relative'
    }}>
      <div style={{
        display: 'flex',
        gap: '3rem',
        alignItems: 'center',
        whiteSpace: 'nowrap',
        width: 'max-content',
        animation: 'marquee 32s linear infinite'
      }}>
        {[...streamItems, ...streamItems, ...streamItems].map((item, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="pulse-dot" style={{ width: '6px', height: '6px' }} />
            <span className="mono-tag" style={{ fontSize: '0.7rem' }}>{item.label}:</span>
            <span className="mono-val" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)' }}>{item.val}</span>
            <span style={{ fontSize: '0.65rem', color: 'var(--accent-red)', opacity: 0.85 }}>// {item.status}</span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  );
};


// =====================================================================
// 4. THE PROBLEM: DATA WITHOUT DIRECTION
// =====================================================================
const ProblemSection = ({ isMobile }) => {
  const siloItems = [
    { icon: <Activity size={22} />, title: "Data Overload", subtitle: "Charts, scores, and percentages", stat: "Too much noise", tag: "COMPLEXITY" },
    { icon: <Utensils size={22} />, title: "Manual Logging", subtitle: "Every meal, rep, and metric", stat: "Constant input", tag: "EFFORT" },
    { icon: <Watch size={22} />, title: "Noisy Screens", subtitle: "Alerts, pings, and bright displays", stat: "Always checking", tag: "DISTRACTING" },
    { icon: <MoonIcon size={22} />, title: "Disconnected Tools", subtitle: "Separate apps for every number", stat: "No clear picture", tag: "FRAGMENTED" },
  ];

  return (
    <section id="system" className="section" style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg-primary)' }}>
      <CinematicBackdrop
        image="/images/athlete_training_run.jpg"
        bgBase="var(--bg-primary)"
        variant="subtle"
        altMotion
      />
      <div className="section-divider" />
      <div className="container" style={{ paddingTop: isMobile ? '1.5rem' : '5rem', position: 'relative', zIndex: 10 }}>

        <div style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center', marginBottom: isMobile ? '3rem' : '4.5rem' }}>
          <Reveal>
            <span className="label-tag" style={{
              background: 'var(--bg-tertiary)', color: 'var(--text-secondary)',
              border: '1px solid var(--border-light)', marginBottom: '1.25rem', display: 'inline-flex'
            }}>
              01 // THE PROBLEM
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ marginTop: '0.75rem', marginBottom: '1.25rem' }}>
              When did staying healthy<br />
              <span className="text-gradient">become so complicated?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{ fontSize: isMobile ? '1.02rem' : '1.18rem', maxWidth: '620px', margin: '0 auto' }}>
              Sleep scores. Recovery percentages. Heart rate variability. Calories. Steps. There's more health data available than ever.
              <strong style={{ color: 'var(--text-primary)' }}> Making sense of it shouldn't be another daily task.</strong>
            </p>
          </Reveal>
        </div>

        {/* Silos Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
          gap: '1.25rem',
          marginBottom: '3rem'
        }}>
          {siloItems.map((item, i) => (
            <Reveal key={item.title} delay={0.1 + i * 0.08}>
              <div
                className="shimmer-card"
                style={{
                  padding: '1.75rem 1.25rem',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                    <div style={{
                      width: '40px', height: '40px', borderRadius: '10px',
                      background: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'var(--text-secondary)'
                    }}>
                      {item.icon}
                    </div>
                    <span className="mono-tag" style={{ color: 'var(--accent-red)', fontSize: '0.62rem' }}>
                      {item.tag}
                    </span>
                  </div>
                  <h4 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', lineHeight: 1.5 }}>{item.subtitle}</p>
                </div>

                <div style={{
                  marginTop: '1.5rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border-light)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span className="mono-tag" style={{ fontSize: '0.65rem' }}>CHALLENGE</span>
                  <span className="mono-val" style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 600 }}>{item.stat}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* The Synthesis Solution */}
        <Reveal delay={0.35}>
          <div
            className="glass-card"
            style={{
              maxWidth: '860px',
              margin: '0 auto',
              padding: isMobile ? '2rem 1.25rem' : '2.75rem 2rem',
              textAlign: 'center'
            }}
          >
            <span className="mono-tag" style={{ color: 'var(--accent-red)', marginBottom: '0.5rem', display: 'inline-block' }}>
              CORE PHILOSOPHY
            </span>
            <h3 style={{ fontSize: isMobile ? '1.35rem' : '1.75rem', marginBottom: '1rem' }}>
              Talk to your coach. Build your plan.
            </h3>
            <p style={{ fontSize: isMobile ? '0.95rem' : '1.08rem', color: 'var(--text-secondary)', maxWidth: '660px', margin: '0 auto', lineHeight: 1.7 }}>
              Yuguyu pairs a personal AI coach with a screenless wearable. Share your goals and lifestyle, plan your routine, and leave the numbers to Yuguyu.
            </p>
          </div>
        </Reveal>

      </div>
    </section>
  );
};


// =====================================================================
// 4B. SCREENLESS WEARABLE WRIST BAND SHOWCASE
// =====================================================================
const ScreenlessWearableSection = ({ isMobile, onCtaClick }) => {
  return (
    <section id="wearable-band" className="section" style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg-secondary)' }}>
      <CinematicBackdrop
        image="/images/sensor_macro_detail.jpg"
        bgBase="var(--bg-secondary)"
        variant="halo"
      />
      <div className="section-divider" />

      <div className="container" style={{ paddingTop: isMobile ? '1.5rem' : '5rem', position: 'relative', zIndex: 10 }}>

        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto', marginBottom: isMobile ? '3rem' : '4.5rem' }}>
          <Reveal>
            <span className="label-tag" style={{
              background: 'rgba(225, 29, 72, 0.08)', color: 'var(--accent-red)',
              border: '1px solid rgba(225, 29, 72, 0.25)', marginBottom: '1.25rem', display: 'inline-flex'
            }}>
              <Watch size={14} style={{ marginRight: '6px' }} />
              COMING // THE BAND
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ marginTop: '0.75rem', marginBottom: '1.25rem' }}>
              Quietly working<br />
              <span className="text-gradient-accent">in the background.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{ fontSize: isMobile ? '1.02rem' : '1.18rem', maxWidth: '640px', margin: '0 auto' }}>
              A screenless wearable that keeps your coach connected to your body. No distracting screens. No constant checking. Just the information your coach needs to guide you.
            </p>
          </Reveal>
        </div>

        {/* Dual Industrial Hardware Showcase */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          gap: '2rem',
          alignItems: 'stretch',
          marginBottom: '3.5rem'
        }}>
          {/* Card 1: Universal Wearable Sync */}
          <Reveal delay={0.1}>
            <div className="glass-card" style={{
              height: '100%',
              padding: isMobile ? '1.75rem 1rem' : '2.25rem 1.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span className="mono-tag" style={{ color: 'var(--accent-red)', fontWeight: 700 }}>
                    01 // CONVERSATIONAL CONTEXT
                  </span>
                  <span className="mono-tag" style={{ background: 'var(--bg-tertiary)', padding: '3px 9px', borderRadius: '4px' }}>
                    BUILDING
                  </span>
                </div>

                <h3 style={{ fontSize: isMobile ? '1.35rem' : '1.65rem', marginBottom: '0.85rem' }}>
                  Guided by Your Conversations
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '1.75rem' }}>
                  Tell your coach what you want to achieve, how you live, and how you feel. The wearable adds continuous body data behind the scenes so your coach guides every step around real life.
                </p>

                {/* Telemetry Metric Widgets */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                  gap: '0.85rem',
                  marginBottom: '1.5rem'
                }}>
                  {/* Sync Stream Status */}
                  <div style={{
                    background: 'transparent',
                    borderTop: '1px solid rgba(16, 185, 129, 0.35)',
                    padding: '0.75rem 0.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '50%',
                      background: 'rgba(16, 185, 129, 0.12)',
                      border: '1.5px solid #10B981',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                    }}>
                      <RefreshCw size={15} color="#10B981" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.62rem', fontFamily: 'var(--font-mono)', color: 'var(--text-tertiary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        CONVERSATIONS
                      </div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#10B981', letterSpacing: '-0.01em' }}>
                        Personal <span style={{ fontSize: '0.68rem', fontWeight: 600, color: 'var(--text-secondary)' }}>YOUR CONTEXT</span>
                      </div>
                    </div>
                  </div>

                  {/* Normalized AI Baseline */}
                  <div style={{
                    background: 'transparent',
                    borderTop: '1px solid rgba(147, 51, 234, 0.35)',
                    padding: '0.75rem 0.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '50%',
                      background: 'rgba(147, 51, 234, 0.12)',
                      border: '1.5px solid #9333EA',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                    }}>
                      <Activity size={16} color="#9333EA" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.62rem', fontFamily: 'var(--font-mono)', color: 'var(--text-tertiary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        PLANNING
                      </div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.01em' }}>
                        Guided <span style={{ fontSize: '0.68rem', fontWeight: 600, color: 'var(--accent-red)' }}>YOUR COACH</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tag Pills */}
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
                <span className="mono-tag" style={{ background: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px' }}>
                  GOALS & PREFERENCES
                </span>
                <span className="mono-tag" style={{ background: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px' }}>
                  DAILY CONTEXT
                </span>
                <span className="mono-tag" style={{ background: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px' }}>
                  ROUTINE PLANNING
                </span>
                <span className="mono-tag" style={{ background: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px' }}>
                  PERSONAL GUIDANCE
                </span>
              </div>
            </div>
          </Reveal>

          {/* Card 2: Proprietary Hardware R&D */}
          <Reveal delay={0.2}>
            <div className="glass-card" style={{
              height: '100%',
              padding: isMobile ? '1.75rem 1rem' : '2.25rem 1.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span className="mono-tag" style={{ color: 'var(--accent-red)', fontWeight: 700 }}>
                    02 // THE SCREENLESS BAND
                  </span>
                  <span className="mono-tag" style={{ background: 'var(--bg-tertiary)', padding: '3px 9px', borderRadius: '4px' }}>
                    BUILDING
                  </span>
                </div>

                <h3 style={{ fontSize: isMobile ? '1.35rem' : '1.65rem', marginBottom: '0.85rem' }}>
                  The Band Behind the Coach
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '1.75rem' }}>
                  Yuguyu is building a screenless wearable that continuously collects health and activity data in the background, giving your coach what it needs without asking you to check a display.
                </p>

                {/* Telemetry Metric Widgets */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                  gap: '0.85rem',
                  marginBottom: '1.5rem'
                }}>
                  {/* R&D Stage */}
                  <div style={{
                    background: 'transparent',
                    borderTop: '1px solid rgba(225, 29, 72, 0.35)',
                    padding: '0.75rem 0.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '50%',
                      background: 'rgba(225, 29, 72, 0.12)',
                      border: '1.5px solid var(--accent-red)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                    }}>
                      <Cpu size={16} color="var(--accent-red)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.62rem', fontFamily: 'var(--font-mono)', color: 'var(--text-tertiary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        STATUS
                      </div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--accent-red)', letterSpacing: '-0.01em' }}>
                        Building <span style={{ fontSize: '0.68rem', fontWeight: 600, color: 'var(--text-secondary)' }}>IDEA STAGE</span>
                      </div>
                    </div>
                  </div>

                  {/* Early Access Cohort */}
                  <div style={{
                    background: 'transparent',
                    borderTop: '1px solid rgba(56, 189, 248, 0.35)',
                    padding: '0.75rem 0.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '50%',
                      background: 'rgba(56, 189, 248, 0.12)',
                      border: '1.5px solid #38BDF8',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                    }}>
                      <Shield size={16} color="#38BDF8" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.62rem', fontFamily: 'var(--font-mono)', color: 'var(--text-tertiary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        EARLY ACCESS
                      </div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.01em' }}>
                        Coming Soon <span style={{ fontSize: '0.68rem', fontWeight: 600, color: '#38BDF8' }}>OPEN</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tag Pills */}
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
                <span className="mono-tag" style={{ background: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px' }}>
                  SCREENLESS DESIGN
                </span>
                <span className="mono-tag" style={{ background: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px' }}>
                  ZERO NOTIFICATIONS
                </span>
                <span className="mono-tag" style={{ background: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px' }}>
                  TRAINING, SLEEP & RECOVERY
                </span>
                <span className="mono-tag" style={{ background: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px' }}>
                  COMING SOON
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Human Performance in Action - Real Athletes */}
        <div style={{ marginBottom: '4.5rem' }}>
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem auto' }}>
            <Reveal>
              <span className="label-tag" style={{
                background: 'rgba(225, 29, 72, 0.08)', color: 'var(--accent-red)',
                border: '1px solid rgba(225, 29, 72, 0.2)', marginBottom: '0.75rem', display: 'inline-flex'
              }}>
                THE BAND // TRAINING, SLEEP & RECOVERY
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h3 style={{ fontSize: isMobile ? '1.5rem' : '1.95rem', marginBottom: '0.75rem' }}>
                Continuous Signals Without the Noise.
              </h3>
            </Reveal>
            <Reveal delay={0.12}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.6 }}>
                Designed to keep your coach connected to your training, sleep, and recovery while you focus on your day.
              </p>
            </Reveal>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
            gap: '1.5rem'
          }}>
            {/* Card 1: Training */}
            <Reveal delay={0.1}>
              <div className="cinematic-card" style={{ height: '100%' }}>
                <div className="cinematic-img-wrap" style={{ height: isMobile ? '215px' : '320px' }}>
                  <img
                    src="/images/athlete_gym_strength.jpg"
                    alt="Person training in gym with screenless band"
                    className="cinematic-img"
                  />
                  <div className="cinematic-gradient-overlay" />
                  <div style={{
                    position: 'absolute', top: '14px', right: '14px',
                    background: 'rgba(12, 12, 18, 0.92)', backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(225, 29, 72, 0.45)', borderRadius: '10px',
                    padding: '5px 11px', fontSize: '0.7rem', fontFamily: 'var(--font-mono)',
                    color: 'var(--accent-red)', fontWeight: 700, letterSpacing: '0.04em',
                    zIndex: 6
                  }}>
                    TRAINING // BUILDING
                  </div>
                </div>
                <div className="cinematic-text-body" style={{ padding: isMobile ? '0 0.75rem 1.25rem' : '0 1.75rem 2rem', marginTop: isMobile ? '-2rem' : '-3rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1.18rem', marginBottom: '0.45rem', color: 'var(--text-primary)', textShadow: '0 2px 12px rgba(0,0,0,0.8)' }}>
                      Training Without Checking a Screen
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                      A low profile strap designed to capture workouts and daily movement effortlessly so your coach has the numbers while you train.
                    </p>
                  </div>
                  <div className="mono-tag" style={{ color: 'var(--text-tertiary)', fontSize: '0.68rem', marginTop: '1.25rem', borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem' }}>
                    WORKOUT CAPTURE • NO SCREEN CHECKING
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Card 2: Sleep */}
            <Reveal delay={0.18}>
              <div className="cinematic-card" style={{ height: '100%' }}>
                <div className="cinematic-img-wrap" style={{ height: isMobile ? '215px' : '320px' }}>
                  <img
                    src="/images/sleep_recovery_rest.jpg"
                    alt="Person sleeping comfortably wearing screenless band"
                    className="cinematic-img"
                  />
                  <div className="cinematic-gradient-overlay" />
                  <div style={{
                    position: 'absolute', top: '14px', right: '14px',
                    background: 'rgba(12, 12, 18, 0.92)', backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(16, 185, 129, 0.45)', borderRadius: '10px',
                    padding: '5px 11px', fontSize: '0.7rem', fontFamily: 'var(--font-mono)',
                    color: '#10B981', fontWeight: 700, letterSpacing: '0.04em',
                    zIndex: 6
                  }}>
                    SLEEP // COMING
                  </div>
                </div>
                <div className="cinematic-text-body" style={{ padding: isMobile ? '0 0.75rem 1.25rem' : '0 1.75rem 2rem', marginTop: isMobile ? '-2rem' : '-3rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1.18rem', marginBottom: '0.45rem', color: 'var(--text-primary)', textShadow: '0 2px 12px rgba(0,0,0,0.8)' }}>
                      Sleep Without Bedroom Glow
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                      Screenless design keeps displays and notifications off your wrist overnight while collecting sleep signals for your coach.
                    </p>
                  </div>
                  <div className="mono-tag" style={{ color: 'var(--text-tertiary)', fontSize: '0.68rem', marginTop: '1.25rem', borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem' }}>
                    OVERNIGHT SIGNALS • QUIET DESIGN
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Card 3: Recovery */}
            <Reveal delay={0.26}>
              <div className="cinematic-card" style={{ height: '100%' }}>
                <div className="cinematic-img-wrap" style={{ height: isMobile ? '215px' : '320px' }}>
                  <img
                    src="/images/athlete_training_run.jpg"
                    alt="Runner outdoors wearing screenless band"
                    className="cinematic-img"
                  />
                  <div className="cinematic-gradient-overlay" />
                  <div style={{
                    position: 'absolute', top: '14px', right: '14px',
                    background: 'rgba(12, 12, 18, 0.92)', backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(56, 189, 248, 0.45)', borderRadius: '10px',
                    padding: '5px 11px', fontSize: '0.7rem', fontFamily: 'var(--font-mono)',
                    color: '#38BDF8', fontWeight: 700, letterSpacing: '0.04em',
                    zIndex: 6
                  }}>
                    RECOVERY // COMING
                  </div>
                </div>
                <div className="cinematic-text-body" style={{ padding: isMobile ? '0 0.75rem 1.25rem' : '0 1.75rem 2rem', marginTop: isMobile ? '-2rem' : '-3rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1.18rem', marginBottom: '0.45rem', color: 'var(--text-primary)', textShadow: '0 2px 12px rgba(0,0,0,0.8)' }}>
                      Recovery Tracked For You
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                      Gathers continuous recovery signals in the background and brings only the meaningful patterns into your coaching conversations.
                    </p>
                  </div>
                  <div className="mono-tag" style={{ color: 'var(--text-tertiary)', fontSize: '0.68rem', marginTop: '1.25rem', borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem' }}>
                    BACKGROUND RECOVERY • COACH READY
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 3 Core Wrist Band Principles */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
          gap: '1.25rem',
          marginBottom: '3rem'
        }}>
          {[
            {
              title: "Quietly Working in the Background",
              desc: "No bright screens, no constant checking, and no dashboard homework. The wearable stays out of your way while keeping your coach informed.",
              icon: <Watch size={20} color="var(--accent-red)" />
            },
            {
              title: "Data Collected For Your Coach",
              desc: "Designed to be worn comfortably through workouts, workdays, and sleep so your coach always has a clear picture of your body.",
              icon: <Shield size={20} color="var(--accent-red)" />
            },
            {
              title: "The Longer You Wear It",
              desc: "Paired with your conversations, continuous wearable data helps your coach learn your body and deliver increasingly personalised guidance.",
              icon: <Brain size={20} color="var(--accent-red)" />
            }
          ].map((item, idx) => (
            <Reveal key={item.title} delay={0.1 + idx * 0.08}>
              <div
                className="glass-card"
                style={{
                  padding: '1.75rem 1rem',
                  height: '100%'
                }}
              >
                <div style={{
                  width: '38px', height: '38px', borderRadius: '10px',
                  background: 'rgba(225, 29, 72, 0.08)', border: '1px solid rgba(225, 29, 72, 0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1rem'
                }}>
                  {item.icon}
                </div>
                <h4 style={{ fontSize: '1.12rem', marginBottom: '0.5rem' }}>{item.title}</h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* CTA Bar */}
        <Reveal delay={0.3}>
          <div style={{
            borderTop: '1px solid rgba(225, 29, 72, 0.35)',
            padding: isMobile ? '1.75rem 0.5rem' : '2.25rem 0.5rem',
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            justifyContent: 'space-between',
            alignItems: isMobile ? 'flex-start' : 'center',
            gap: '1.5rem'
          }}>
            <div>
              <span className="mono-tag" style={{ color: 'var(--accent-red)', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                COMING SOON
              </span>
              <h4 style={{ fontSize: isMobile ? '1.2rem' : '1.35rem', marginBottom: '0.25rem' }}>
                Ready to meet your coach?
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: 0 }}>
                A more personal way to manage your health and fitness is coming.
              </p>
            </div>
            <button
              onClick={onCtaClick}
              className="btn btn-accent"
              style={{ padding: '0.75rem 1.6rem', fontSize: '0.9rem', whiteSpace: 'nowrap' }}
            >
              Join the Journey <ArrowRight size={16} style={{ marginLeft: '6px' }} />
            </button>
          </div>
        </Reveal>

      </div>
    </section>
  );
};


// =====================================================================
// 5. YUGUYU’S HEALTH & FITNESS TELEMETRY MATRIX (Categories 1 to 7)
// =====================================================================
const TelemetryMatrixSection = ({ isMobile }) => {
  const [activeCategory, setActiveCategory] = useState(0);

  const categories = [
    {
      id: 'cardio',
      name: 'Cardiovascular Health',
      icon: <HeartPulse size={18} />,
      source: 'THE BAND (COMING)',
      sourceType: 'wearable',
      headline: 'Heart and Recovery Signals',
      purpose: 'Your coach follows cardiovascular trends, training load, and recovery against your own baseline, bringing important patterns to your attention.',
      metrics: [
        { name: 'Heart Rate (HR)', desc: 'Continuous beats per minute collected quietly across daily life and workouts', sample: 'COMING' },
        { name: 'Resting Heart Rate (RHR)', desc: 'Overnight resting pulse monitored to spot recovery shifts', sample: 'COMING' },
        { name: 'Heart Rate Variability (HRV)', desc: 'Recovery signal reviewed by your coach against your baseline', sample: 'COMING' },
        { name: 'Exercise Heart Rate', desc: 'Effort intensity across strength, running, and conditioning', sample: 'COMING' },
        { name: 'Post Workout Recovery', desc: 'How quickly your heart rate settles after training sessions', sample: 'COMING' },
        { name: 'Aerobic Fitness Trend', desc: 'Long term cardiovascular fitness tracked automatically over time', sample: 'BUILDING' },
      ],
      aiInterpretation: 'Your coach tracks cardiovascular recovery patterns behind the scenes and brings anything noteworthy into your conversations when planning what comes next.'
    },
    {
      id: 'sleep',
      name: 'Sleep & Recovery',
      icon: <MoonIcon size={18} />,
      source: 'BAND + APP (BUILDING)',
      sourceType: 'hybrid',
      headline: 'Overnight Rest & Readiness',
      purpose: 'Pairs overnight sleep signals with training load and how you feel, letting your coach guide intensity without making you interpret sleep scores.',
      metrics: [
        { name: 'Total Sleep Duration', desc: 'Time asleep minus wake interruptions, gathered without a screen', sample: 'COMING' },
        { name: 'Sleep & Wake Timing', desc: 'Overnight sleep and wake timing captured quietly in the background', sample: 'COMING' },
        { name: 'Sleep Rhythm', desc: 'Sleep patterns across your daily routine and training weeks', sample: 'BUILDING' },
        { name: 'Sleep Efficiency', desc: 'Time spent asleep relative to time in bed', sample: 'COMING' },
        { name: 'Sleep Latency', desc: 'How long it takes to wind down and fall asleep', sample: 'COMING' },
        { name: 'Sleep Interruptions', desc: 'Overnight restlessness and wake events', sample: 'COMING' },
        { name: 'Sleep Stages', desc: 'Estimated light, deep, and REM sleep breakdown', sample: 'COMING' },
        { name: 'Daily Readiness', desc: 'Readiness signal helping your coach plan today’s intensity', sample: 'BUILDING' },
        { name: 'Reported Muscle Soreness', desc: 'Shared quickly in conversation or check in with your coach', sample: 'BUILDING' },
      ],
      aiInterpretation: 'Instead of asking you to decode sleep scores every morning, your coach reviews overnight signals and turns them into clear daily training guidance.'
    },
    {
      id: 'activity',
      name: 'Activity & Movement',
      icon: <Activity size={18} />,
      source: 'THE BAND (COMING)',
      sourceType: 'wearable',
      headline: 'Daily Movement & Training Load',
      purpose: 'Captures movement outside the gym alongside structured workouts so your coach understands your full daily activity.',
      metrics: [
        { name: 'Daily Step Count', desc: 'Daily walking and movement volume captured in the background', sample: 'COMING' },
        { name: 'Distance Covered', desc: 'Total distance across workouts and everyday movement', sample: 'COMING' },
        { name: 'Active Minutes', desc: 'Time spent in moderate to vigorous movement', sample: 'COMING' },
        { name: 'Sedentary Time', desc: 'Periods of rest and sitting across your workday', sample: 'BUILDING' },
        { name: 'Active Energy', desc: 'Movement output across training and daily activity', sample: 'COMING' },
        { name: 'Baseline Energy', desc: 'Estimated daily baseline energy needs', sample: 'BUILDING' },
        { name: 'Workout Detection', desc: 'Automatic recognition of walking, running, and training sessions', sample: 'COMING' },
        { name: 'Route & Pace (Connected)', desc: 'Outdoor pace and distance via connected phone', sample: 'BUILDING' },
      ],
      aiInterpretation: 'Your coach automatically combines daily walking, movement, and workouts so you never have to manually log every step or session.'
    },
    {
      id: 'workout',
      name: 'Workout Performance',
      icon: <Target size={18} />,
      source: 'YUGUYU APP (BUILDING)',
      sourceType: 'app',
      headline: 'Your Journey, Documented',
      purpose: 'Keep a clear record of your workouts, habits, milestones, and conversations so you can see your progress and plan what comes next with your coach.',
      metrics: [
        { name: 'Exercises, Sets, Reps & Weights', desc: 'Clean record of strength, conditioning, and bodyweight sessions', sample: 'BUILDING' },
        { name: 'Training Volume', desc: 'Workload documented across sessions, weeks, and blocks', sample: 'BUILDING' },
        { name: 'Personal Milestones', desc: 'Strength, endurance, and habit milestones saved automatically', sample: 'COMING' },
        { name: 'Workout Duration', desc: 'Session lengths shaped around your schedule', sample: 'BUILDING' },
        { name: 'Planned Routines', desc: 'Workouts and splits built collaboratively with your coach', sample: 'BUILDING' },
        { name: 'Effort & RPE', desc: 'How sessions felt captured right alongside wearable data', sample: 'BUILDING' },
        { name: 'Session History', desc: 'Organized log of workouts and conversations over time', sample: 'BUILDING' },
      ],
      aiInterpretation: 'Talk with your coach to review recent workouts, reflect on milestones, and plan what comes next without maintaining spreadsheets.'
    },
    {
      id: 'respiratory',
      name: 'Respiratory & Baseline',
      icon: <Wind size={18} />,
      source: 'THE BAND (COMING)',
      sourceType: 'wearable',
      headline: 'Quiet Overnight Context',
      purpose: 'Adds gentle overnight biometric context so your coach spots meaningful patterns in your body early. Estimates, not medical testing.',
      metrics: [
        { name: 'Respiratory Rate', desc: 'Breathing rate trends observed quietly during sleep', sample: 'COMING' },
        { name: 'Blood Oxygen (SpO₂)', desc: 'Estimated oxygen saturation trends via optical sensing', sample: 'COMING' },
        { name: 'Overnight Skin Temperature', desc: 'Subtle shifts relative to your own baseline during rest', sample: 'COMING' },
        { name: 'Future Sensor Expansion', desc: 'Additional biometric capabilities explored on our roadmap', sample: 'COMING' },
      ],
      aiInterpretation: 'Your coach watches overnight baseline patterns in the background and brings anything worth noting into your conversation.'
    },
    {
      id: 'nutrition',
      name: 'Nutrition & Body Comp',
      icon: <Utensils size={18} />,
      source: 'YUGUYU APP (BUILDING)',
      sourceType: 'app',
      headline: 'Simple Nutrition & Habits',
      purpose: 'Discuss meals, hydration, and nutrition preferences with your coach so fueling aligns with your goals without tedious calorie counting.',
      metrics: [
        { name: 'Daily Intake', desc: 'Share meals conversationally with your coach', sample: 'BUILDING' },
        { name: 'Protein, Carbs & Fat', desc: 'Macronutrient balance paired with your training plan', sample: 'BUILDING' },
        { name: 'Hydration & Fiber', desc: 'Simple daily recovery and nutrition habits', sample: 'BUILDING' },
        { name: 'Meal Timing', desc: 'Plan eating windows around workouts and sleep preferences', sample: 'BUILDING' },
        { name: 'Energy Balance', desc: 'Intake context paired with daily movement', sample: 'BUILDING' },
        { name: 'Weight Trend', desc: 'Calm rolling trend view without daily noise', sample: 'BUILDING' },
        { name: 'Body Composition', desc: 'Optional trends via compatible smart scales', sample: 'COMING' },
      ],
      aiInterpretation: 'Share your food preferences and routine with your coach to plan simple nutrition habits that support your workouts and energy.'
    },
    {
      id: 'stress',
      name: 'Lifestyle & Check Ins',
      icon: <Smile size={18} />,
      source: 'APP + BAND (BUILDING)',
      sourceType: 'hybrid',
      headline: 'Conversations & Daily Context',
      purpose: 'Combines conversations about your day, goals, and lifestyle with wearable signals so your coach understands both you and your body.',
      metrics: [
        { name: 'Physiological Stress', desc: 'Autonomic strain patterns inferred from heart and recovery signals', sample: 'COMING' },
        { name: 'Mood & Energy Check In', desc: 'Share how you feel naturally with your coach', sample: 'BUILDING' },
        { name: 'Daily Schedule', desc: 'Tell your coach about your routine and upcoming plans', sample: 'BUILDING' },
        { name: 'Muscle Soreness', desc: 'Quick context on how your body feels before training', sample: 'BUILDING' },
        { name: 'Daily Habits', desc: 'Habits tracked collaboratively around your goals', sample: 'BUILDING' },
        { name: 'Caffeine & Evening Habits', desc: 'Notice how timing connects with your sleep and energy', sample: 'BUILDING' },
        { name: 'Conversation Notes', desc: 'Important notes and preferences remembered by your coach', sample: 'BUILDING' },
      ],
      aiInterpretation: 'The more you talk, the better your coach understands your day, your preferences, and how to build a routine that fits you.'
    }
  ];

  const current = categories[activeCategory];

  return (
    <section id="telemetry-matrix" className="section" style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg-secondary)' }}>
      <CinematicBackdrop
        image="/images/yuguyu_wearable_hero.jpg"
        bgBase="var(--bg-secondary)"
        variant="subtle"
        altMotion
      />
      <div className="section-divider" />

      <div className="container" style={{ paddingTop: isMobile ? '1.5rem' : '5rem', position: 'relative', zIndex: 10 }}>

        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto', marginBottom: isMobile ? '2.5rem' : '3.5rem' }}>
          <Reveal>
            <span className="label-tag" style={{
              background: 'rgba(225, 29, 72, 0.08)', color: 'var(--accent-red)',
              border: '1px solid rgba(225, 29, 72, 0.2)', marginBottom: '1.25rem', display: 'inline-flex'
            }}>
              02 // HEALTH INTELLIGENCE
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ marginTop: '0.75rem', marginBottom: '1.25rem' }}>
              Leave the numbers<br />
              <span className="text-gradient">to your coach.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{ fontSize: isMobile ? '1rem' : '1.15rem' }}>
              Your coach follows your health metrics, identifies patterns and brings the important things to your attention. Explore the numbers whenever you want, without having to monitor them every day.
            </p>
          </Reveal>
        </div>

        {/* Category Horizontal Filter Tabs */}
        {isMobile && (
          <div className="mono-tag" style={{ fontSize: '0.62rem', color: 'var(--text-tertiary)', marginBottom: '0.5rem', letterSpacing: '0.08em' }}>
            SWIPE CATEGORIES →
          </div>
        )}
        <div style={{
          display: 'flex',
          gap: '0.65rem',
          overflowX: 'auto',
          maxWidth: '100%',
          paddingBottom: '1rem',
          marginBottom: isMobile ? '1.25rem' : '2.5rem',
          scrollbarWidth: 'none',
          scrollSnapType: 'x proximity',
          WebkitOverflowScrolling: 'touch'
        }}>
          {categories.map((cat, idx) => {
            const isSel = activeCategory === idx;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(idx)}
                className="matrix-category-tab"
                style={{
                  background: isSel ? 'var(--text-primary)' : 'var(--bg-tertiary)',
                  color: isSel ? 'var(--bg-primary)' : 'var(--text-secondary)',
                  border: `1px solid ${isSel ? 'var(--text-primary)' : 'var(--border-light)'}`,
                  boxShadow: isSel ? '0 4px 20px rgba(0,0,0,0.4)' : 'none'
                }}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
                <span className="mono-tag" style={{
                  color: isSel ? 'var(--accent-red)' : 'var(--text-tertiary)',
                  fontSize: '0.65rem',
                  fontWeight: 700
                }}>
                  0{idx + 1}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="shimmer-card"
            style={{
              padding: isMobile ? '1.5rem 0.5rem' : '2.25rem 0.5rem'
            }}
          >
            {/* Header info */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'center', flexDirection: isMobile ? 'column' : 'row', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '1.5rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.5rem' }}>
                  <span className={`source-badge-${current.sourceType}`}>
                    SOURCE: {current.source}
                  </span>
                  <span className="mono-tag" style={{ fontSize: '0.68rem' }}>
                    CATEGORY 0{activeCategory + 1}
                  </span>
                </div>
                <h3 style={{ fontSize: isMobile ? '1.4rem' : '1.85rem' }}>
                  {current.headline}
                </h3>
              </div>

              <div style={{ maxWidth: isMobile ? '100%' : '440px', textAlign: isMobile ? 'left' : 'right' }}>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
                  {current.purpose}
                </p>
              </div>
            </div>

            {/* Metrics Table / Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
              gap: '1rem',
              marginBottom: '2rem'
            }}>
              {current.metrics.map((m) => (
                <div
                  key={m.name}
                  style={{
                    background: 'transparent',
                    padding: '1.1rem 0.5rem',
                    borderTop: '1px solid var(--border-light)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.5rem'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                      {m.name}
                    </div>
                    <span className="mono-val" style={{
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: 'var(--accent-red)',
                      background: 'rgba(225, 29, 72, 0.08)',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      whiteSpace: 'nowrap'
                    }}>
                      {m.sample}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-tertiary)', lineHeight: 1.5 }}>
                    {m.desc}
                  </div>
                </div>
              ))}
            </div>

            {/* AI Coach Interpretation Box */}
            <div style={{
              background: 'transparent',
              borderLeft: '2px solid var(--accent-red)',
              padding: '1rem 1.25rem',
              display: 'flex',
              gap: '14px',
              alignItems: 'flex-start'
            }}>
              <div style={{
                width: '32px', height: '32px', borderRadius: '8px',
                background: 'var(--accent-red)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                <Brain size={17} color="#fff" />
              </div>
              <div>
                <span className="mono-tag" style={{ color: 'var(--accent-red)', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                  YUGUYU AI COACH // HOW IT GUIDES YOU (COMING)
                </span>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                  {current.aiInterpretation}
                </p>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};


// =====================================================================
// 6. THE 5 CALCULATED INDICES (What Yuguyu Calculates From Everything)
// =====================================================================
const CalculatedIndicesSection = ({ isMobile }) => {
  const indices = [
    {
      num: '01',
      title: 'Daily Readiness',
      score: 'BUILDING',
      status: 'Recovery Synthesis',
      color: '#22c55e',
      desc: 'Combines overnight sleep, heart recovery signals, recent training load, and how you feel.',
      impact: 'Helps your coach recommend the right focus and intensity for your day.'
    },
    {
      num: '02',
      title: 'Sleep & Rhythm',
      score: 'COMING',
      status: 'Overnight Patterns',
      color: 'var(--accent-purple)',
      desc: 'Follows sleep duration, timing, and overnight rest quality quietly in the background.',
      impact: 'Gives your coach clear context on how rested your body is without dashboard homework.'
    },
    {
      num: '03',
      title: 'Personalised Training Plan',
      score: 'BUILDING',
      status: 'Collaborative Planning',
      color: 'var(--accent-red)',
      desc: 'Aligns workout volume, exercise choices, and pacing with your goals and daily routine.',
      impact: 'Lets you and your coach build a routine around your life and adjust effortlessly.'
    },
    {
      num: '04',
      title: 'Personalised Guidance',
      score: 'BUILDING',
      status: 'Context + Body Data',
      color: 'var(--accent-orange)',
      desc: 'Pairs what you share in conversation with patterns captured by the wearable.',
      impact: 'The more you talk and wear it, the more personal your coach becomes.'
    },
    {
      num: '05',
      title: 'Your Documented Journey',
      score: 'COMING',
      status: 'Milestones & History',
      color: '#06b6d4',
      desc: 'Keeps an organized record of your workouts, habits, milestones, and coaching conversations.',
      impact: 'Lets you look back at how far you have come and plan what comes next with your coach.'
    }
  ];

  return (
    <section id="calculated-indices" className="section" style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg-primary)' }}>
      <CinematicBackdrop
        image="/images/sleep_recovery_rest.jpg"
        bgBase="var(--bg-primary)"
        variant="halo"
      />
      <div className="section-divider" />

      <div className="container" style={{ paddingTop: isMobile ? '1.5rem' : '5rem', position: 'relative', zIndex: 10 }}>

        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto', marginBottom: isMobile ? '3rem' : '4.5rem' }}>
          <Reveal>
            <span className="label-tag" style={{
              background: 'rgba(225, 29, 72, 0.08)', color: 'var(--accent-red)',
              border: '1px solid rgba(225, 29, 72, 0.2)', marginBottom: '1.25rem', display: 'inline-flex'
            }}>
              03 // PERSONALISATION
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ marginTop: '0.75rem', marginBottom: '1.25rem' }}>
              The more you talk, the better it knows you.<br />
              <span className="text-gradient">The longer you wear it, the better it knows your body.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{ fontSize: isMobile ? '1rem' : '1.15rem' }}>
              Your conversations provide context. Your wearable provides data. Combined, they help your coach deliver increasingly personalised guidance.
            </p>
          </Reveal>
        </div>

        {/* 5 Calculated Indices Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
          gap: '1.5rem',
          maxWidth: '1150px',
          margin: '0 auto'
        }}>
          {indices.map((item, idx) => (
            <Reveal key={item.title} delay={0.1 + idx * 0.08} style={{ gridColumn: idx === 3 && !isMobile ? 'span 1' : idx === 4 && !isMobile ? 'span 2' : 'auto' }}>
              <div
                className="shimmer-card"
                style={{
                  padding: '1.75rem 1.25rem',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                    <span className="mono-tag" style={{ color: item.color, fontWeight: 700, fontSize: '0.85rem' }}>
                      INSIGHT {item.num}
                    </span>
                    <span className="mono-val" style={{ fontSize: '1.15rem', fontWeight: 800, color: item.color }}>
                      {item.score}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>{item.title}</h3>
                  <div className="mono-tag" style={{ color: 'var(--text-tertiary)', marginBottom: '1rem', fontSize: '0.7rem' }}>
                    {item.status.toUpperCase()}
                  </div>

                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    {item.desc}
                  </p>
                </div>

                <div style={{
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border-light)',
                  display: 'flex',
                  gap: '8px',
                  alignItems: 'flex-start'
                }}>
                  <span style={{ color: item.color, fontWeight: 700, fontSize: '0.9rem' }}>→</span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-tertiary)', lineHeight: 1.5 }}>
                    {item.impact}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};


// =====================================================================
// 7. DUAL-SOURCE ARCHITECTURE & HARDWARE ROADMAP
// =====================================================================
const DualEcosystemSection = ({ isMobile, onCtaClick }) => {
  const hardwareRoadmap = [
    { priority: 'Core', tier: 'Building', metric: 'Optical Heart Rate', use: 'Heart rate trends shared directly with your coach', badgeClass: 'badge-essential' },
    { priority: 'Core', tier: 'Building', metric: 'HRV (Overnight Recovery)', use: 'Recovery baseline helping your coach guide your daily plan', badgeClass: 'badge-essential' },
    { priority: 'Core', tier: 'Building', metric: 'Motion & Activity Tracking', use: 'Quiet training, movement, and sleep tracking without a screen', badgeClass: 'badge-essential' },
    { priority: 'Core', tier: 'Building', metric: 'Resting Heart Rate', use: 'Overnight resting pulse to inform your coach’s guidance', badgeClass: 'badge-essential' },
    { priority: 'Planned', tier: 'Coming', metric: 'Skin Temperature Trends', use: 'Overnight baseline shifts surfaced only when relevant', badgeClass: 'badge-high' },
    { priority: 'Planned', tier: 'Coming', metric: 'Respiratory Rate', use: 'Breathing rate trends tracked quietly during sleep', badgeClass: 'badge-high' },
    { priority: 'Planned', tier: 'Coming', metric: 'SpO₂ Blood Oxygen', use: 'Estimated oxygen saturation trends via optical sensing', badgeClass: 'badge-high' },
    { priority: 'Future', tier: 'Roadmap', metric: 'Yuguyu Games', use: 'Being designed and built for the fitness community. More details coming soon.', badgeClass: 'badge-optional' },
    { priority: 'Future', tier: 'Roadmap', metric: 'Route & Pace Integration', use: 'Outdoor run and conditioning splits paired with phone tracking', badgeClass: 'badge-optional' },
  ];

  return (
    <section id="dual-ecosystem" className="section" style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg-secondary)' }}>
      <CinematicBackdrop
        image="/images/athlete_gym_strength.jpg"
        bgBase="var(--bg-secondary)"
        variant="subtle"
        altMotion
      />
      <div className="section-divider" />

      <div className="container" style={{ paddingTop: isMobile ? '1.5rem' : '5rem', position: 'relative', zIndex: 10 }}>

        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto', marginBottom: isMobile ? '3rem' : '4.5rem' }}>
          <Reveal>
            <span className="label-tag" style={{
              background: 'var(--bg-tertiary)', color: 'var(--text-secondary)',
              border: '1px solid var(--border-light)', marginBottom: '1.25rem', display: 'inline-flex'
            }}>
              04 // ECOSYSTEM & YUGUYU GAMES
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ marginTop: '0.75rem', marginBottom: '1.25rem' }}>
              Personal AI Coach, Screenless Band,<br />
              <span className="text-gradient">and Yuguyu Games.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{ fontSize: isMobile ? '1rem' : '1.15rem' }}>
              Talk to your coach, let the screenless wearable connect your coach to your body, and discover Yuguyu Games, currently being designed and built for the fitness community.
            </p>
          </Reveal>
        </div>

        {/* Dual Source Convergence Visualization */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 0.8fr 1fr',
          gap: isMobile ? '1.5rem' : '2rem',
          alignItems: 'center',
          marginBottom: '5rem'
        }}>
          {/* Source 1: The Coach & App */}
          <Reveal delay={0.1}>
            <div className="flow-node-cinematic">
              <div className="flow-img-wrap">
                <img
                  src="/images/nutrition_fuel_prep.jpg"
                  alt="Person planning routines and meals with Yuguyu"
                />
                <div className="flow-gradient-overlay" />
                <span className="mono-tag" style={{ position: 'absolute', top: '12px', left: '12px', fontSize: '0.64rem', background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', padding: '3px 9px', borderRadius: '6px', color: 'var(--text-primary)', border: '1px solid var(--border-light)', zIndex: 5 }}>
                  BUILDING // THE COACH
                </span>
              </div>
              <div className="flow-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="source-badge-app">PILLAR 01</span>
                  <span className="mono-tag">CONVERSATIONAL PLANNING</span>
                </div>
                <h3 style={{ fontSize: '1.4rem', margin: 0 }}>The AI Coach & App</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  Tell your coach what you want to achieve, how you live, and how you feel. Plan your workouts, nutrition, sleep, and recovery while leaving tracking to Yuguyu.
                </p>
                <ul style={{ margin: '0.25rem 0 0 0', paddingLeft: '1.2rem', color: 'var(--text-tertiary)', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <li>Conversational planning around your goals and lifestyle</li>
                  <li>Clear guidance across workouts, nutrition, sleep, and recovery</li>
                  <li>Important patterns brought to your attention automatically</li>
                  <li>Workouts, habits, and milestones documented in one place</li>
                  <li>Explore the numbers whenever you want</li>
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Center Convergence: Yuguyu Games */}
          <Reveal delay={0.2}>
            <div style={{
              padding: '2rem 1.25rem',
              textAlign: 'center',
              textShadow: '0 2px 18px rgba(0,0,0,0.9)'
            }}>
              <div style={{
                width: '54px', height: '54px', borderRadius: '50%',
                background: 'var(--accent-red)', margin: '0 auto 1rem',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Flame size={26} color="#fff" />
              </div>
              <span className="mono-tag" style={{ color: 'var(--accent-red)', fontWeight: 800, display: 'block', marginBottom: '4px' }}>
                COMING // FOR THE COMMUNITY
              </span>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Yuguyu Games</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
                Being designed and built for the fitness community. Details stay quiet for now. More coming soon.
              </p>
            </div>
          </Reveal>

          {/* Source 2: The Screenless Band */}
          <Reveal delay={0.3}>
            <div className="flow-node-cinematic">
              <div className="flow-img-wrap">
                <img
                  src="/images/athlete_gym_strength.jpg"
                  alt="Person training with barbell and screenless band"
                />
                <div className="flow-gradient-overlay" />
                <span className="mono-tag" style={{ position: 'absolute', top: '12px', left: '12px', fontSize: '0.64rem', background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', padding: '3px 9px', borderRadius: '6px', color: 'var(--accent-red)', border: '1px solid rgba(225, 29, 72, 0.4)', zIndex: 5 }}>
                  COMING // THE BAND
                </span>
              </div>
              <div className="flow-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="source-badge-wearable">PILLAR 02</span>
                  <span className="mono-tag">BACKGROUND DATA</span>
                </div>
                <h3 style={{ fontSize: '1.4rem', margin: 0 }}>The Screenless Band</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  A screenless wearable that keeps your coach connected to your body. No distracting screens. No constant checking.
                </p>
                <ul style={{ margin: '0.25rem 0 0 0', paddingLeft: '1.2rem', color: 'var(--text-tertiary)', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <li>No screen, no alerts, no constant checking</li>
                  <li>Continuous training and daily movement capture</li>
                  <li>Quiet overnight sleep duration and timing signals</li>
                  <li>Recovery patterns sent straight to your coach</li>
                  <li>Comfortable design built for everyday wear</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Section 9: Hardware Prioritization Roadmap */}
        <div id="hardware-roadmap" style={{ scrollMarginTop: '100px' }}>
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3rem auto' }}>
            <span className="mono-tag" style={{ color: 'var(--accent-red)', marginBottom: '0.5rem', display: 'inline-block' }}>
              BUILDING NOW // BAND & ECOSYSTEM ROADMAP
            </span>
            <h3 style={{ fontSize: isMobile ? '1.5rem' : '2.1rem', marginBottom: '0.75rem' }}>
              What the Wearable Captures for Your Coach
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Yuguyu is building reliable background health and activity tracking so your coach has the right context without making you manage the numbers.
            </p>
          </div>

          {/* Roadmap High Tech Table */}
          {isMobile && (
            <div className="mono-tag" style={{ fontSize: '0.62rem', color: 'var(--text-tertiary)', marginBottom: '0.5rem', letterSpacing: '0.08em' }}>
              SWIPE ROADMAP →
            </div>
          )}
          <div style={{ overflowX: 'auto', maxWidth: '100%', WebkitOverflowScrolling: 'touch', marginBottom: '2.5rem' }}>
            <table className="telemetry-table" style={{ minWidth: isMobile ? '540px' : '100%' }}>
              <thead>
                <tr>
                  <th style={{ width: '15%' }}>FOCUS</th>
                  <th style={{ width: '12%' }}>STAGE</th>
                  <th style={{ width: '28%' }}>CAPABILITY</th>
                  <th style={{ width: '45%' }}>HOW IT HELPS YOUR ROUTINE</th>
                </tr>
              </thead>
              <tbody>
                {hardwareRoadmap.map((row, i) => (
                  <tr key={i}>
                    <td>
                      <span className={row.badgeClass}>{row.priority}</span>
                    </td>
                    <td>
                      <span className="mono-val" style={{ fontWeight: 700, color: 'var(--text-tertiary)' }}>{row.tier}</span>
                    </td>
                    <td>
                      <span style={{ fontWeight: 700, fontFamily: 'var(--font-heading)' }}>{row.metric}</span>
                    </td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                      {row.use}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Responsible Health Disclaimer */}
          <div style={{
            borderTop: '1px solid var(--border-light)',
            padding: '1.5rem 0.5rem 0.5rem',
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            maxWidth: '920px',
            margin: '0 auto'
          }}>
            <AlertCircle size={20} color="var(--accent-red)" style={{ flexShrink: 0 }} />
            <p style={{ fontSize: '0.84rem', color: 'var(--text-tertiary)', margin: 0, lineHeight: 1.6 }}>
              <strong>Transparency:</strong> Yuguyu is currently building its personal AI coach, screenless wearable, and upcoming Yuguyu Games. Wellness and recovery insights are designed for general fitness guidance and are not medical diagnoses.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};


// =====================================================================
// 8. THE AI COACH IN ACTION (Interactive Scenario Simulator)
// =====================================================================
const CoachInAction = ({ isMobile }) => {
  const [selectedScenario, setSelectedScenario] = useState(0);

  const scenarios = [
    {
      label: "Build Your Plan",
      athleteImage: "/images/athlete_gym_strength.jpg",
      athleteName: "Concept Scenario 01",
      athleteRole: "Training & Nutrition Planning",
      athleteState: "Collaborative Plan • Concept",
      query: "I want to build strength four days a week and eat better around my workday. Can we map out a routine?",
      analysis: [
        "Your coach learns your schedule, preferences, and fitness goals through natural conversation.",
        "It pairs those goals with your daily energy and recovery patterns from the screenless band.",
        "You and your coach shape a clear workout and nutrition plan tailored to your everyday life."
      ],
      directive: "Setting up four balanced strength sessions and simple meal guidelines around your workday, while your band tracks activity, sleep, and recovery quietly in the background."
    },
    {
      label: "Leave the Numbers to Us",
      athleteImage: "/images/sleep_recovery_rest.jpg",
      athleteName: "Concept Scenario 02",
      athleteRole: "Sleep & Recovery Check-In",
      athleteState: "Background Tracking • Concept",
      query: "I keep seeing recovery and heart rate numbers everywhere, how should I train today without guessing?",
      analysis: [
        "Your screenless wearable collects sleep duration, heart rate variability, and recovery signals overnight.",
        "Instead of leaving you to interpret raw percentages, your coach translates what actually matters.",
        "You get straightforward guidance so staying healthy never feels like another daily chore."
      ],
      directive: "Your overnight recovery signals look solid, with slightly lighter deep sleep. Keep today's session focused on clean technique and steady pacing, and leave the metrics to us."
    },
    {
      label: "Talk About Your Day",
      athleteImage: "/images/nutrition_fuel_prep.jpg",
      athleteName: "Concept Scenario 03",
      athleteRole: "Lifestyle & Energy Context",
      athleteState: "Personalised Coaching • Concept",
      query: "Feeling sluggish after back to back meetings today, though I still want to move before dinner.",
      analysis: [
        "Your conversation adds context that sensors alone cannot see, like mental fatigue or how you feel.",
        "Your wearable data adds how your body has been recovering over recent days.",
        "Combining conversations with biometric context helps your coach give truly personalised guidance."
      ],
      directive: "Let's swap the heavy conditioning for a brisk 30 minute run and mobility work before dinner, helping you recharge without overtaxing your evening energy."
    },
    {
      label: "Your Journey, Documented",
      athleteImage: "/images/athlete_training_run.jpg",
      athleteName: "Concept Scenario 04",
      athleteRole: "Milestones & Progress Review",
      athleteState: "Progress Record • Concept",
      query: "How have my workouts, sleep habits, and energy progressed over this past month?",
      analysis: [
        "Every conversation, completed workout, habit, and milestone is organized in one continuous record.",
        "Your coach spots long term patterns across training load, sleep quality, and personal notes.",
        "You can explore the numbers whenever you wish without having to monitor them every day."
      ],
      directive: "Your training volume and average sleep quality both climbed steadily this month. Let's review your milestones and plan the next focus block for your goals."
    },
    {
      label: "Daily Logging",
      athleteImage: "/images/nutrition_fuel_prep.jpg",
      athleteName: "Concept Scenario 05",
      athleteRole: "Meals, Supplements & Habits",
      athleteState: "Daily Check-In • Concept",
      query: "Just finished dinner, took 5g creatine after my workout, had my evening magnesium and Vitamin D tablets, and skipped afternoon coffee today.",
      mealImage: "/images/meal_log_chat.jpg",
      mealCaption: "MEAL PHOTO + LOGGED: 5G CREATINE • MAGNESIUM & VITAMIN D • NO PM CAFFEINE",
      analysis: [
        "From one message and photo, your coach logs grilled salmon, quinoa, avocado, sweet potato, and broccoli alongside your supplements and habits.",
        "Creatine, daily tablets, and afternoon caffeine habits are captured automatically without tapping through tedious checklists or forms.",
        "Over time, Yuguyu connects your nutrition, supplements, and daily routines with your wearable sleep and recovery signals."
      ],
      directive: "All logged for today: post workout dinner, 5g creatine, magnesium and Vitamin D tablets, plus clean afternoon hydration. Your wearable will track overnight recovery automatically as you wind down."
    }
  ];

  const active = scenarios[selectedScenario];

  return (
    <section id="intelligence" className="section" style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg-primary)' }}>
      <CinematicBackdrop
        image="/images/nutrition_fuel_prep.jpg"
        bgBase="var(--bg-primary)"
        variant="halo"
      />
      <div className="section-divider" />

      <div className="container" style={{ paddingTop: isMobile ? '1.5rem' : '5rem', position: 'relative', zIndex: 10 }}>

        {/* Title */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto', marginBottom: isMobile ? '2.5rem' : '4rem' }}>
          <Reveal>
            <span className="label-tag" style={{
              background: 'rgba(225, 29, 72, 0.08)', color: 'var(--accent-red)',
              border: '1px solid rgba(225, 29, 72, 0.18)', marginBottom: '1.25rem', display: 'inline-flex'
            }}>
              05 // YOUR PERSONAL COACH
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ marginTop: '0.75rem', marginBottom: '1.25rem' }}>
              It starts with a conversation.<br />
              <span className="text-gradient">Leave the numbers to Yuguyu.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{ fontSize: isMobile ? '1rem' : '1.15rem' }}>
              Tell your coach what you want to achieve, how you live and how you feel. The more you talk, the better it knows you. Combined with quiet tracking from your wearable, you plan your workouts, nutrition, sleep, and recovery.
            </p>
          </Reveal>
        </div>

        {/* Scenario Pill Selectors */}
        <div style={{
          display: isMobile ? 'grid' : 'flex',
          gridTemplateColumns: isMobile ? '1fr 1fr' : undefined,
          gap: isMobile ? '0.55rem' : '0.75rem',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: isMobile ? '1.75rem' : '2.5rem'
        }}>
          {scenarios.map((sc, i) => {
            const isSel = selectedScenario === i;
            return (
              <button
                key={sc.label}
                onClick={() => setSelectedScenario(i)}
                style={{
                  padding: isMobile ? '0.65rem 0.7rem' : '0.65rem 1.25rem',
                  borderRadius: '12px',
                  background: isSel ? 'var(--accent-red)' : 'var(--bg-secondary)',
                  color: isSel ? '#fff' : 'var(--text-secondary)',
                  border: `1px solid ${isSel ? 'var(--accent-crimson)' : 'var(--border-light)'}`,
                  fontSize: isMobile ? '0.78rem' : '0.85rem',
                  fontWeight: 600,
                  fontFamily: 'var(--font-heading)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: isSel ? '0 0 20px var(--accent-glow-red)' : 'none',
                  textAlign: 'center',
                  lineHeight: 1.25,
                  gridColumn: isMobile && scenarios.length % 2 === 1 && i === scenarios.length - 1 ? '1 / -1' : undefined
                }}
              >
                {sc.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Dialogue Terminal */}
        <div style={{ maxWidth: '840px', margin: '0 auto' }}>
          <div
            className="shimmer-card"
            style={{
              overflow: 'visible'
            }}
          >
            {/* Terminal Header */}
            <div style={{
              padding: isMobile ? '0.85rem 0.5rem' : '1rem 0.5rem',
              borderBottom: '1px solid var(--border-light)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-red)' }} />
                <span className="mono-tag" style={{ color: 'var(--text-primary)', fontWeight: 700 }}>
                  YUGUYU PERSONAL COACH // CONCEPT PREVIEW
                </span>
              </div>
              <span className="mono-tag" style={{ color: 'var(--text-tertiary)' }}>
                BUILDING NOW
              </span>
            </div>

            {/* Content Area */}
            <div style={{ padding: isMobile ? '1rem' : '2.25rem', display: 'flex', flexDirection: 'column', gap: isMobile ? '1.25rem' : '1.75rem' }}>

              {/* User Inquiry with Athlete Identity */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`user-${selectedScenario}`}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.35 }}
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: isMobile ? '100%' : '88%',
                    background: 'transparent',
                    borderRight: '2px solid rgba(255, 255, 255, 0.25)',
                    padding: '0.9rem 1.25rem'
                  }}
                >
                  <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
                    <img
                      src={active.athleteImage}
                      alt={active.athleteName}
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '12px',
                        objectFit: 'cover',
                        border: '1.5px solid var(--accent-red)',
                        flexShrink: 0,
                        marginTop: '2px'
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', flexWrap: 'wrap', gap: '4px' }}>
                        <div>
                          <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                            {active.athleteName}
                          </span>
                          <span style={{ fontSize: '0.74rem', color: 'var(--text-tertiary)', marginLeft: '8px' }}>
                            {active.athleteRole}
                          </span>
                        </div>
                        <span className="mono-tag" style={{ color: 'var(--accent-red)', fontSize: '0.64rem', background: 'rgba(225, 29, 72, 0.08)', padding: '2px 8px', borderRadius: '4px' }}>
                          {active.athleteState}
                        </span>
                      </div>
                      <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: isMobile ? '0.92rem' : '0.98rem', lineHeight: 1.6 }}>
                        "{active.query}"
                      </p>
                      {active.mealImage && (
                        <div style={{
                          marginTop: '0.85rem',
                          maxWidth: isMobile ? '100%' : '320px',
                          borderRadius: '12px',
                          overflow: 'hidden',
                          border: '1px solid var(--border-light)',
                          background: 'rgba(255, 255, 255, 0.03)'
                        }}>
                          <img
                            src={active.mealImage}
                            alt="Meal logged in coach chat"
                            style={{
                              width: '100%',
                              aspectRatio: '16 / 10',
                              objectFit: 'cover',
                              display: 'block'
                            }}
                          />
                          {active.mealCaption && (
                            <div
                              className="mono-tag"
                              style={{
                                padding: '0.5rem 0.75rem',
                                fontSize: '0.62rem',
                                color: 'var(--text-tertiary)',
                                borderTop: '1px solid var(--border-light)',
                                letterSpacing: '0.06em'
                              }}
                            >
                              {active.mealCaption}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Coach Telemetry Evaluation */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`coach-${selectedScenario}`}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.45 }}
                  style={{
                    alignSelf: 'flex-start',
                    maxWidth: isMobile ? '100%' : '92%',
                    background: 'transparent',
                    borderLeft: '2px solid var(--accent-red)',
                    padding: isMobile ? '0.85rem 1rem' : '1.25rem 1.5rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                    <div style={{
                      width: '28px', height: '28px', borderRadius: '8px',
                      background: 'var(--accent-red)', display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <Brain size={16} color="#fff" />
                    </div>
                    <div>
                      <div className="mono-tag" style={{ color: 'var(--accent-red)', fontWeight: 700, fontSize: '0.7rem' }}>
                        YUGUYU COACH RESPONSE (CONCEPT)
                      </div>
                    </div>
                  </div>

                  {/* Bulleted Diagnostic Points */}
                  <div style={{ marginBottom: '1.25rem' }}>
                    <div className="mono-tag" style={{ marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                      WHAT THE COACH CONSIDERS:
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {active.analysis.map((pt, idx) => (
                        <li key={idx} style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.55 }}>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actionable Directive */}
                  <div style={{
                    padding: '1.1rem 1.25rem',
                    borderRadius: '12px',
                    background: 'rgba(225, 29, 72, 0.08)',
                    border: '1px solid rgba(225, 29, 72, 0.2)'
                  }}>
                    <div className="mono-tag" style={{ color: 'var(--accent-red)', marginBottom: '4px', fontWeight: 700 }}>
                      → COACH GUIDANCE
                    </div>
                    <p style={{ margin: 0, fontSize: isMobile ? '0.9rem' : '0.98rem', color: 'var(--text-primary)', lineHeight: 1.6, fontWeight: 500 }}>
                      {active.directive}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};


// =====================================================================
// 9. CLOSING SECTION & EARLY ACCESS CALL TO ACTION
// =====================================================================
const ClosingSection = ({ isMobile, onCtaClick }) => {
  return (
    <section className="section" style={{
      position: 'relative', overflow: 'hidden',
      padding: isMobile ? '4rem 0' : '9rem 0',
      background: 'var(--bg-primary)'
    }}>
      <CinematicBackdrop
        image="/images/athlete_training_run.jpg"
        bgBase="var(--bg-primary)"
        variant="closing"
        showHalo
      />
      <div className="section-divider" />

      <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 10 }}>
        <Reveal>
          <span className="label-tag" style={{
            background: 'rgba(225, 29, 72, 0.08)', color: 'var(--accent-red)',
            border: '1px solid rgba(225, 29, 72, 0.18)', marginBottom: '1.5rem', display: 'inline-flex'
          }}>
            BUILDING NOW // COMING SOON
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 style={{
            fontSize: isMobile ? 'clamp(2.2rem, 8vw, 3.2rem)' : 'clamp(3rem, 5vw, 4.5rem)',
            marginBottom: '1.5rem', lineHeight: 1.08
          }}>
            Ready to meet<br />
            <span className="text-gradient-accent">your coach?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p style={{
            fontSize: isMobile ? '1.05rem' : '1.25rem',
            color: 'var(--text-secondary)',
            maxWidth: '640px', margin: '0 auto 2.5rem auto',
            lineHeight: 1.7
          }}>
            A more personal way to manage your health and fitness is coming. Talk to your coach, shape your routine, and leave the numbers to Yuguyu, alongside Yuguyu Games for the fitness community.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onCtaClick}
            className="btn btn-accent"
            style={{ padding: '1.15rem 2.75rem', fontSize: '1.1rem' }}
          >
            Get Early Access <ArrowRight size={19} style={{ marginLeft: '10px' }} />
          </motion.button>
        </Reveal>
      </div>
    </section>
  );
};


// =====================================================================
// 10. CONTACT / EARLY ACCESS MODAL
// =====================================================================
const ContactModal = ({ onClose, isMobile, onNavigate }) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', focus: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch("https://formspree.io/f/mrppkyky", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setSubmitted(true);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form", error);
      alert("Something went wrong. Please try again.");
    }
    setIsSubmitting(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(5, 5, 5, 0.85)',
        backdropFilter: 'blur(16px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: isMobile ? '0.85rem' : '1.5rem',
        overflowY: 'auto'
      }}
    >
      <div
        className="glass-card"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '560px',
          maxHeight: '90vh',
          overflowY: 'auto',
          overscrollBehavior: 'contain',
          background: 'var(--bg-secondary)',
          backdropFilter: 'blur(20px)',
          border: '1px solid var(--border-light)',
          borderRadius: isMobile ? '18px' : '24px',
          padding: isMobile ? '1.5rem 1.15rem 2rem' : '2.5rem 2.25rem',
          boxShadow: '0 25px 60px rgba(0,0,0,0.8)',
          textShadow: 'none'
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: 'absolute', top: isMobile ? '1rem' : '1.5rem', right: isMobile ? '1rem' : '1.5rem',
            width: '36px', height: '36px', borderRadius: '50%',
            background: 'var(--bg-tertiary)', border: '1px solid var(--border-light)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--text-primary)', cursor: 'pointer'
          }}
        >
          <X size={17} />
        </button>

        <div>
          <span className="mono-tag" style={{ color: 'var(--accent-red)', marginBottom: '6px', display: 'inline-block' }}>
            EARLY ACCESS // BUILDING
          </span>
          <h2 style={{ fontSize: isMobile ? '1.8rem' : '2.3rem', marginBottom: '0.75rem', lineHeight: 1.1 }}>
            Join <span className="text-gradient-accent">Early Access</span> as we build.
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            Yuguyu is building a personal AI health and fitness coach powered by a screenless wearable, alongside Yuguyu Games. Join to follow updates and get early access as it takes shape.
          </p>
        </div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              textAlign: 'center', padding: '2.5rem 1.5rem', borderRadius: '16px',
              background: 'var(--bg-tertiary)', border: '1px solid var(--border-light)'
            }}
          >
            <div style={{
              width: '52px', height: '52px', borderRadius: '50%',
              background: 'rgba(34, 197, 94, 0.1)', border: '2px solid #22c55e',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1.25rem'
            }}>
              <CheckCircle2 size={24} color="#22c55e" />
            </div>
            <h3 style={{ marginBottom: '0.5rem', fontSize: '1.4rem' }}>You're on the List.</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.75rem', fontSize: '0.92rem', lineHeight: 1.6 }}>
              Thank you for joining. We will share updates as we build your personal AI coach, the screenless wearable, and upcoming Yuguyu Games.
            </p>
            <button onClick={onClose} className="btn btn-primary" style={{ padding: '0.75rem 2rem' }}>
              Return to Website
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label htmlFor="modal-name" className="mono-tag" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                FULL NAME *
              </label>
              <input
                id="modal-name"
                name="name"
                required
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your name"
                style={{
                  width: '100%', padding: '0.85rem 1rem', borderRadius: '10px',
                  background: 'var(--bg-tertiary)', border: '1px solid var(--border-light)',
                  color: 'var(--text-primary)', fontSize: isMobile ? '16px' : '0.95rem'
                }}
              />
            </div>

            <div>
              <label htmlFor="modal-email" className="mono-tag" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                EMAIL ADDRESS *
              </label>
              <input
                id="modal-email"
                name="email"
                required
                type="email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@domain.com"
                style={{
                  width: '100%', padding: '0.85rem 1rem', borderRadius: '10px',
                  background: 'var(--bg-tertiary)', border: '1px solid var(--border-light)',
                  color: 'var(--text-primary)', fontSize: isMobile ? '16px' : '0.95rem'
                }}
              />
            </div>

            <div>
              <label htmlFor="modal-phone" className="mono-tag" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                PHONE NUMBER (OPTIONAL)
              </label>
              <input
                id="modal-phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 555 019 2834"
                style={{
                  width: '100%', padding: '0.85rem 1rem', borderRadius: '10px',
                  background: 'var(--bg-tertiary)', border: '1px solid var(--border-light)',
                  color: 'var(--text-primary)', fontSize: isMobile ? '16px' : '0.95rem'
                }}
              />
            </div>

            <div>
              <label htmlFor="modal-focus" className="mono-tag" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                WHAT ARE YOUR HEALTH OR FITNESS GOALS?
              </label>
              <input
                id="modal-focus"
                name="focus"
                type="text"
                value={formData.focus}
                onChange={e => setFormData({ ...formData, focus: e.target.value })}
                placeholder="e.g. Strength training, nutrition, better sleep and recovery"
                style={{
                  width: '100%', padding: '0.85rem 1rem', borderRadius: '10px',
                  background: 'var(--bg-tertiary)', border: '1px solid var(--border-light)',
                  color: 'var(--text-primary)', fontSize: isMobile ? '16px' : '0.95rem'
                }}
              />
            </div>

            <div>
              <label htmlFor="modal-message" className="mono-tag" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                INTERESTS / GOALS (OPTIONAL)
              </label>
              <textarea
                id="modal-message"
                name="message"
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
                placeholder="e.g. Interested in the personal AI coach, screenless band, or Yuguyu Games..."
                rows={2}
                style={{
                  width: '100%', padding: '0.85rem 1rem', borderRadius: '10px',
                  background: 'var(--bg-tertiary)', border: '1px solid var(--border-light)',
                  color: 'var(--text-primary)', fontSize: isMobile ? '16px' : '0.95rem', resize: 'vertical'
                }}
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className="btn btn-accent"
              style={{ padding: '0.95rem', fontSize: '1rem', width: '100%', opacity: isSubmitting ? 0.7 : 1, marginTop: '0.5rem' }}
            >
              {isSubmitting ? 'Joining...' : 'Get Early Access'} <ArrowRight size={17} style={{ marginLeft: '8px' }} />
            </motion.button>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)', textAlign: 'center', margin: 0, lineHeight: 1.5 }}>
              No spam. By joining, you agree to our{' '}
              <a
                href="#/privacy"
                onClick={(e) => {
                  e.preventDefault();
                  onClose();
                  onNavigate?.('privacy');
                }}
                style={{ color: 'var(--text-secondary)', textDecoration: 'underline' }}
              >
                Privacy Policy
              </a>{' '}
              and{' '}
              <a
                href="#/terms"
                onClick={(e) => {
                  e.preventDefault();
                  onClose();
                  onNavigate?.('terms');
                }}
                style={{ color: 'var(--text-secondary)', textDecoration: 'underline' }}
              >
                Terms of Service
              </a>.
            </p>
          </form>
        )}
      </div>
    </motion.div>
  );
};


// =====================================================================
// 11. FOOTER
// =====================================================================
const Footer = ({ isMobile, onNavigate }) => (
  <footer style={{
    padding: '4rem 0 2.5rem', background: 'var(--bg-secondary)',
    position: 'relative', borderTop: '1px solid var(--border-light)'
  }}>
    <div className="container">
      <div style={{
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        justifyContent: 'space-between',
        alignItems: isMobile ? 'center' : 'flex-start',
        gap: '2.5rem',
        marginBottom: '3rem'
      }}>
        {/* Brand */}
        <div style={{ textAlign: isMobile ? 'center' : 'left' }}>
          <div style={{ fontSize: '1.6rem', fontWeight: '800', fontFamily: 'var(--font-logo)', letterSpacing: '-0.04em', marginBottom: '0.75rem' }}>
            <span style={{ color: 'var(--text-primary)' }}>Yugu</span><span style={{ color: 'var(--accent-red)' }}>yu</span>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-tertiary)', maxWidth: '340px', margin: isMobile ? '0 auto 1.25rem' : '0 0 1.25rem 0', lineHeight: 1.6 }}>
            A personal AI health and fitness coach powered by a screenless wearable, alongside Yuguyu Games, being designed and built for the fitness community.
          </p>
          {/* Social Links */}
          <div style={{ display: 'flex', gap: '0.65rem', justifyContent: isMobile ? 'center' : 'flex-start', alignItems: 'center' }}>
            <a
              href="https://www.instagram.com/yuguyuhealth?lqvp=MXJ3aDlxYnJ4bXNjbw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Yuguyu on Instagram"
              title="Instagram"
              style={{
                width: '38px', height: '38px', borderRadius: '50%',
                background: 'var(--bg-tertiary)', border: '1px solid var(--border-light)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-secondary)', transition: 'all 0.2s ease'
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.borderColor = 'var(--accent-red)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.borderColor = 'var(--border-light)'; }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            <a
              href="https://x.com/yuguyuhealth?s=11"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Yuguyu on X"
              title="X"
              style={{
                width: '38px', height: '38px', borderRadius: '50%',
                background: 'var(--bg-tertiary)', border: '1px solid var(--border-light)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-secondary)', transition: 'all 0.2s ease'
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.borderColor = 'var(--accent-red)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.borderColor = 'var(--border-light)'; }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/company/yuguyuhealth/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Yuguyu on LinkedIn"
              title="LinkedIn"
              style={{
                width: '38px', height: '38px', borderRadius: '50%',
                background: 'var(--bg-tertiary)', border: '1px solid var(--border-light)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-secondary)', transition: 'all 0.2s ease'
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.borderColor = 'var(--accent-red)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.borderColor = 'var(--border-light)'; }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

        {/* Links Navigation */}
        <div style={{ display: 'flex', gap: isMobile ? '2rem' : '3.5rem', flexWrap: 'wrap', justifyContent: isMobile ? 'center' : 'flex-end' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <span className="mono-tag" style={{ color: 'var(--text-primary)', marginBottom: '0.25rem' }}>ECOSYSTEM</span>
            <a href="#/" onClick={(e) => { e.preventDefault(); onNavigate('home'); }} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Home</a>
            <a href="#/coach" onClick={(e) => { e.preventDefault(); onNavigate('coach'); }} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>The Coach</a>
            <a href="#/band" onClick={(e) => { e.preventDefault(); onNavigate('band'); }} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>The Band</a>
            <a href="#/telemetry" onClick={(e) => { e.preventDefault(); onNavigate('telemetry'); }} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Tracked Signals</a>
            <a href="#/indices" onClick={(e) => { e.preventDefault(); onNavigate('indices'); }} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Core Insights</a>
            <a href="#/ecosystem" onClick={(e) => { e.preventDefault(); onNavigate('ecosystem'); }} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Yuguyu Games</a>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <span className="mono-tag" style={{ color: 'var(--text-primary)', marginBottom: '0.25rem' }}>COMPANY</span>
            <a href="#/coach" onClick={(e) => { e.preventDefault(); onNavigate('coach'); }} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Meet The Coach</a>
            <a href="#/privacy" onClick={(e) => { e.preventDefault(); onNavigate('privacy'); }} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Privacy Policy</a>
            <a href="#/terms" onClick={(e) => { e.preventDefault(); onNavigate('terms'); }} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Terms of Service</a>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <span className="mono-tag" style={{ color: 'var(--text-primary)', marginBottom: '0.25rem' }}>CONNECT</span>
            <a href="https://www.instagram.com/yuguyuhealth?lqvp=MXJ3aDlxYnJ4bXNjbw==" target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Instagram</a>
            <a href="https://x.com/yuguyuhealth?s=11" target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>X</a>
            <a href="https://www.linkedin.com/company/yuguyuhealth/" target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>LinkedIn</a>
          </div>
        </div>
      </div>

      {/* Bottom Legal bar */}
      <div style={{
        borderTop: '1px solid var(--border-light)',
        paddingTop: '1.75rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: isMobile ? 'column' : 'row',
        gap: '0.75rem',
        fontSize: '0.78rem',
        color: 'var(--text-tertiary)'
      }}>
        <span className="mono-tag" style={{ fontSize: '0.68rem' }}>
          TALK TO YOUR COACH // PLAN YOUR ROUTINE // LEAVE THE NUMBERS TO YUGUYU
        </span>
      </div>
    </div>
  </footer>
);

// 12. ROOT APPLICATION
// =====================================================================

// =====================================================================
// DEDICATED PAGE COMPONENTS & ROUTER
// =====================================================================

const PageHeader = ({ tag, title, highlight, description, isMobile, bgImage = '/images/yuguyu_wearable_hero.jpg' }) => (
  <div style={{
    paddingTop: isMobile ? '5.5rem' : '8.5rem',
    paddingBottom: isMobile ? '1.75rem' : '3.5rem',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
    background: 'var(--bg-primary)'
  }}>
    <CinematicBackdrop
      image={bgImage}
      bgBase="var(--bg-primary)"
      variant="halo"
      showHalo
    />

    <div className="container" style={{ position: 'relative', zIndex: 10 }}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="label-tag" style={{
          background: 'rgba(225, 29, 72, 0.08)', color: 'var(--accent-red)',
          border: '1px solid rgba(225, 29, 72, 0.25)', marginBottom: '1.25rem', display: 'inline-flex'
        }}>
          {tag}
        </span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 18, scale: 0.985, filter: 'blur(12px)' }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.95, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        style={{
          fontSize: isMobile ? 'clamp(2rem, 7vw, 2.6rem)' : 'clamp(2.8rem, 4.5vw, 3.8rem)',
          fontWeight: 800,
          marginBottom: '1.25rem',
          lineHeight: 1.1
        }}
      >
        {title} {highlight && <span className="text-gradient-accent">{highlight}</span>}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.16 }}
        style={{
          fontSize: isMobile ? '1rem' : '1.18rem',
          color: 'var(--text-secondary)',
          maxWidth: '680px',
          margin: '0 auto',
          lineHeight: 1.7
        }}
      >
        {description}
      </motion.p>
    </div>
  </div>
);

// Platform Modules Explorer Grid (Home page)
const PlatformOverviewSection = ({ isMobile, onNavigate }) => {
  const modules = [
    {
      id: 'coach',
      tag: 'SECTION 01 // BUILDING',
      title: 'The Coach',
      desc: 'It starts with a conversation. Talk to your coach about your goals and lifestyle, build your plan, and leave the tracking to Yuguyu.',
      icon: <Brain size={24} color="var(--accent-red)" />,
      badge: 'BUILDING',
      cta: 'Explore The Coach'
    },
    {
      id: 'band',
      tag: 'SECTION 02 // COMING',
      title: 'The Band',
      desc: 'Quietly working in the background. A screenless wearable that keeps your coach connected to your body without constant checking.',
      icon: <Watch size={24} color="var(--accent-red)" />,
      badge: 'COMING',
      cta: 'Explore The Band'
    },
    {
      id: 'ecosystem',
      tag: 'SECTION 03 // COMING',
      title: 'Yuguyu Games',
      desc: 'Something new is taking shape. Being designed and built for the fitness community.',
      icon: <Radio size={24} color="var(--accent-red)" />,
      badge: 'COMING',
      cta: 'Discover More'
    },
    {
      id: 'telemetry',
      tag: 'SIGNALS // BUILDING',
      title: 'Tracked Signals',
      desc: 'Your wearable collects training, sleep, nutrition, and recovery signals quietly so your coach can understand your body and guide you.',
      icon: <Layers size={24} color="var(--accent-red)" />,
      badge: 'BUILDING',
      cta: 'Explore Signals'
    },
    {
      id: 'indices',
      tag: 'INTELLIGENCE // BUILDING',
      title: 'Core Insights',
      desc: 'Leave the numbers to your coach. See how Yuguyu turns raw health data into clear guidance you can explore whenever you want.',
      icon: <Activity size={24} color="var(--accent-red)" />,
      badge: 'BUILDING',
      cta: 'View Insights'
    }
  ];

  return (
    <section className="section" style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg-secondary)' }}>
      <CinematicBackdrop
        image="/images/sensor_macro_detail.jpg"
        bgBase="var(--bg-secondary)"
        variant="subtle"
        altMotion
      />
      <div className="section-divider" />
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3.5rem auto' }}>
          <Reveal>
            <span className="label-tag" style={{
              background: 'rgba(225, 29, 72, 0.08)', color: 'var(--accent-red)',
              border: '1px solid rgba(225, 29, 72, 0.2)', marginBottom: '1.25rem', display: 'inline-flex'
            }}>
              THE ECOSYSTEM // BUILDING NOW
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ marginTop: '0.75rem', marginBottom: '1.25rem' }}>
              Explore the <span className="text-gradient">Yuguyu Ecosystem.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{ fontSize: isMobile ? '1rem' : '1.15rem' }}>
              We are building a connected fitness ecosystem around The Coach, The Band, and Yuguyu Games.
            </p>
          </Reveal>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? 'minmax(0, 1fr)' : 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: isMobile ? '1.15rem' : '1.5rem'
        }}>
          {modules.map((m, idx) => (
            <Reveal key={m.id} delay={0.05 * idx}>
              <div
                className="glass-card"
                onClick={() => onNavigate(m.id)}
                style={{
                  padding: '1.75rem 1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: '100%',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                    <div style={{
                      width: '46px', height: '46px', borderRadius: '12px',
                      background: 'var(--bg-tertiary)', border: '1px solid var(--border-light)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      {m.icon}
                    </div>
                    <span className="mono-tag" style={{ color: 'var(--accent-red)' }}>{m.badge}</span>
                  </div>

                  <span className="mono-tag" style={{ color: 'var(--text-tertiary)', display: 'block', marginBottom: '6px' }}>
                    {m.tag}
                  </span>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', lineHeight: 1.25 }}>
                    {m.title}
                  </h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.75rem' }}>
                    {m.desc}
                  </p>
                </div>

                <div style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9rem'
                }}>
                  <span>{m.cta}</span>
                  <ArrowRight size={16} color="var(--accent-red)" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// Technical Specs Grid (Band Page)
const BandSpecsSection = ({ isMobile, onCtaClick }) => {
  const specs = [
    { category: 'No Screen (Coming)', spec: 'Zero distracting screens and zero notifications so you stay present instead of checking metrics all day' },
    { category: 'Training Tracking (Building)', spec: 'Quietly tracks workouts, effort, and daily activity so your coach understands how you move' },
    { category: 'Sleep Tracking (Coming)', spec: 'Captures sleep stages and overnight rest quietly without glowing light or bedside screens' },
    { category: 'Recovery Signals (Building)', spec: 'Gathers recovery and heart rate variability data so your coach knows how your body responds' },
    { category: 'All Day Comfort (Coming)', spec: 'Lightweight, minimal strap built for effortless everyday wear across workouts, work, and sleep' },
    { category: 'Coach Sync (Building)', spec: 'Streams continuous health and activity context straight to your personal AI coach' }
  ];

  return (
    <section className="section" style={{ background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
      <CinematicBackdrop
        image="/images/yuguyu_wearable_hero.jpg"
        bgBase="var(--bg-primary)"
        variant="subtle"
      />
      <div className="section-divider" />
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3rem auto' }}>
          <Reveal>
            <span className="mono-tag" style={{ color: 'var(--accent-red)', marginBottom: '8px', display: 'inline-block' }}>
              WHAT WE ARE BUILDING
            </span>
            <h2 style={{ fontSize: isMobile ? '1.8rem' : '2.4rem', marginTop: '0.5rem' }}>
              Built for <span className="text-gradient">Quiet Context.</span>
            </h2>
          </Reveal>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
          gap: '1.25rem',
          maxWidth: '960px',
          margin: '0 auto'
        }}>
          {specs.map((item, idx) => (
            <Reveal key={item.category} delay={idx * 0.05}>
              <div className="glass-card" style={{ padding: '1.5rem 1rem' }}>
                <span className="mono-tag" style={{ color: 'var(--accent-red)', display: 'block', marginBottom: '6px' }}>
                  {item.category}
                </span>
                <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                  {item.spec}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// Coach Architecture & Digital Twin (Coach Page)
const CoachArchitectureSection = ({ isMobile, onCtaClick }) => {
  return (
    <section className="section" style={{ background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      <CinematicBackdrop
        image="/images/athlete_gym_strength.jpg"
        bgBase="var(--bg-secondary)"
        variant="subtle"
        altMotion
      />
      <div className="section-divider" />
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3.5rem auto' }}>
          <Reveal>
            <span className="mono-tag" style={{ color: 'var(--accent-red)', marginBottom: '8px', display: 'inline-block' }}>
              HOW THE COACH WORKS
            </span>
            <h2 style={{ fontSize: isMobile ? '1.8rem' : '2.4rem', marginTop: '0.5rem' }}>
              A Partner Built <span className="text-gradient">Around You.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginTop: '1rem', lineHeight: 1.7 }}>
              Tell your coach what you want to achieve, how you live, and how you feel. The more you talk, the better it knows you. The longer you wear the band, the better it knows your body, turning health data into a simple collaborative conversation.
            </p>
          </Reveal>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
          gap: '1.5rem',
          maxWidth: '1100px',
          margin: '0 auto'
        }}>
          <Reveal delay={0.05}>
            <div className="glass-card" style={{ padding: '2rem', height: '100%' }}>
              <Zap size={24} color="var(--accent-red)" style={{ marginBottom: '1rem' }} />
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>Talk About Your Goals</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Share what you want to achieve, how you like to train, and how your day feels so your coach truly understands your lifestyle.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-card" style={{ padding: '2rem', height: '100%' }}>
              <Sliders size={24} color="var(--accent-red)" style={{ marginBottom: '1rem' }} />
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>Build Your Routine</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                From workouts and nutrition to sleep and recovery, collaborate with your coach to build a routine that fits your everyday life.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="glass-card" style={{ padding: '2rem', height: '100%' }}>
              <Shield size={24} color="var(--accent-red)" style={{ marginBottom: '1rem' }} />
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>Leave the Numbers to Yuguyu</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Your wearable tracks health signals in the background while your coach surfaces what matters and documents your fitness journey.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

// 1. HOME PAGE (Overview)
const HomePage = ({ isMobile, onCtaClick, onNavigate }) => (
  <>
    <HeroSection
      isMobile={isMobile}
      onCtaClick={onCtaClick}
      onExploreBand={() => onNavigate('band')}
      onNavigate={onNavigate}
    />
    <TelemetryRibbon />
    <ProblemSection isMobile={isMobile} />
    <PlatformOverviewSection isMobile={isMobile} onNavigate={onNavigate} />
    <ClosingSection isMobile={isMobile} onCtaClick={onCtaClick} />
  </>
);

// 2. BAND PAGE
const BandPage = ({ isMobile, onCtaClick }) => (
  <div>
    <PageHeader
      tag="COMING // SECTION 02"
      title="The"
      highlight="Band"
      description="Quietly working in the background. A screenless wearable that keeps your coach connected to your body without constant checking."
      isMobile={isMobile}
      bgImage="/images/yuguyu_wearable_hero.jpg"
    />
    <ScreenlessWearableSection isMobile={isMobile} onCtaClick={onCtaClick} />
    <BandSpecsSection isMobile={isMobile} onCtaClick={onCtaClick} />
    <ClosingSection isMobile={isMobile} onCtaClick={onCtaClick} />
  </div>
);

// 3. COACH PAGE
const CoachPage = ({ isMobile, onCtaClick }) => (
  <div>
    <PageHeader
      tag="BUILDING // SECTION 01"
      title="The"
      highlight="Coach"
      description="It starts with a conversation. Talk about your goals and lifestyle, plan your routine, and leave the numbers to Yuguyu."
      isMobile={isMobile}
      bgImage="/images/athlete_training_run.jpg"
    />
    <CoachInAction isMobile={isMobile} />
    <CoachArchitectureSection isMobile={isMobile} onCtaClick={onCtaClick} />
    <ClosingSection isMobile={isMobile} onCtaClick={onCtaClick} />
  </div>
);

// 4. TELEMETRY PAGE
const TelemetryPage = ({ isMobile, onCtaClick, onNavigate }) => (
  <div>
    <PageHeader
      tag="BUILDING // TRACKED SIGNALS"
      title="Tracked"
      highlight="Signals"
      description="Quiet wearable signals paired with conversation context, giving your personal AI coach the information it needs without overwhelming you."
      isMobile={isMobile}
      bgImage="/images/sensor_macro_detail.jpg"
    />
    <TelemetryMatrixSection isMobile={isMobile} />
    <section className="section" style={{ background: 'var(--bg-primary)', textAlign: 'center', padding: '4.5rem 0', position: 'relative', overflow: 'hidden' }}>
      <CinematicBackdrop
        image="/images/sensor_macro_detail.jpg"
        bgBase="var(--bg-primary)"
        variant="subtle"
      />
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <Reveal>
          <div className="glass-card" style={{ maxWidth: '720px', margin: '0 auto', padding: '2rem 1.5rem' }}>
            <span className="mono-tag" style={{ color: 'var(--accent-red)', marginBottom: '8px', display: 'inline-block' }}>
              BUILDING NOW
            </span>
            <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem' }}>
              How Yuguyu Connects Your Signals
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.75rem', lineHeight: 1.6 }}>
              These training, sleep, recovery, and lifestyle signals flow quietly to your personal AI coach so it can interpret your health data for you.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={() => onNavigate('indices')} className="btn btn-secondary">
                Explore Core Insights <ArrowRight size={16} style={{ marginLeft: '6px' }} />
              </button>
              <button onClick={onCtaClick} className="btn btn-accent">
                Get Early Access
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  </div>
);

// 5. INDICES PAGE
const IndicesPage = ({ isMobile, onCtaClick }) => (
  <div>
    <PageHeader
      tag="BUILDING // CORE INSIGHTS"
      title="The 5 Core"
      highlight="Insights"
      description="Leave the numbers to your coach. Yuguyu follows your health metrics, spots meaningful patterns, and documents your fitness journey."
      isMobile={isMobile}
      bgImage="/images/sleep_recovery_rest.jpg"
    />
    <CalculatedIndicesSection isMobile={isMobile} />
    <ClosingSection isMobile={isMobile} onCtaClick={onCtaClick} />
  </div>
);

// 6. ECOSYSTEM & YUGUYU GAMES PAGE
const EcosystemPage = ({ isMobile, onCtaClick }) => (
  <div>
    <PageHeader
      tag="COMING // FOR THE FITNESS COMMUNITY"
      title="Yuguyu"
      highlight="Games"
      description="Being designed and built for the fitness community. Details are staying quiet for now, alongside our personal AI coach and screenless wearable."
      isMobile={isMobile}
      bgImage="/images/athlete_gym_strength.jpg"
    />
    <DualEcosystemSection isMobile={isMobile} onCtaClick={onCtaClick} />
    <ClosingSection isMobile={isMobile} onCtaClick={onCtaClick} />
  </div>
);

// Shared Legal Document Layout
const LegalDocumentSection = ({
  isMobile,
  lastUpdated,
  sections,
  activeDoc,
  onNavigate,
  onCtaClick
}) => (
  <section className="section" style={{ background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden', paddingTop: isMobile ? '2.5rem' : '4rem' }}>
    <CinematicBackdrop
      image="/images/sensor_macro_detail.jpg"
      bgBase="var(--bg-secondary)"
      variant="subtle"
    />
    <div className="section-divider" />
    <div className="container" style={{ maxWidth: '860px', position: 'relative', zIndex: 10 }}>
      {/* Meta Header & Switcher */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: isMobile ? 'flex-start' : 'center',
        flexDirection: isMobile ? 'column' : 'row',
        gap: '1rem',
        paddingBottom: '1.5rem',
        marginBottom: '2rem',
        borderBottom: '1px solid var(--border-light)'
      }}>
        <div>
          <span className="mono-tag" style={{ color: 'var(--accent-red)', display: 'block', marginBottom: '0.35rem' }}>
            LEGAL DOCUMENTATION // YUGUYU.COM
          </span>
          <span style={{ fontSize: '0.88rem', color: 'var(--text-tertiary)' }}>
            Last Updated: {lastUpdated}
          </span>
        </div>
        <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => onNavigate('privacy')}
            className={activeDoc === 'privacy' ? 'btn btn-accent' : 'btn btn-secondary'}
            style={{ padding: '0.55rem 1rem', fontSize: '0.84rem' }}
          >
            Privacy Policy
          </button>
          <button
            onClick={() => onNavigate('terms')}
            className={activeDoc === 'terms' ? 'btn btn-accent' : 'btn btn-secondary'}
            style={{ padding: '0.55rem 1rem', fontSize: '0.84rem' }}
          >
            Terms of Service
          </button>
        </div>
      </div>

      {/* Numbered Legal Sections */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {sections.map((sec, idx) => (
          <Reveal key={sec.title} delay={Math.min(idx * 0.04, 0.2)}>
            <div className="glass-card" style={{ padding: isMobile ? '1.35rem' : '1.9rem' }}>
              <span className="mono-tag" style={{ color: 'var(--accent-red)', fontSize: '0.68rem', display: 'block', marginBottom: '0.4rem' }}>
                {String(idx + 1).padStart(2, '0')} // {sec.tag}
              </span>
              <h3 style={{ fontSize: isMobile ? '1.15rem' : '1.32rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                {sec.title}
              </h3>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} style={{
                  fontSize: '0.94rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.72,
                  margin: pIdx === sec.paragraphs.length - 1 && !sec.bullets ? 0 : '0 0 0.85rem 0'
                }}>
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx} style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      {/* Bottom Action Bar */}
      <div style={{
        marginTop: '2.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: isMobile ? 'column' : 'row',
        gap: '1rem'
      }}>
        <button onClick={() => onNavigate('home')} className="btn btn-secondary">
          Back to Home
        </button>
        <button onClick={onCtaClick} className="btn btn-accent">
          Get Early Access <ArrowRight size={16} style={{ marginLeft: '6px' }} />
        </button>
      </div>
    </div>
  </section>
);

// 7. PRIVACY POLICY PAGE
const PrivacyPage = ({ isMobile, onCtaClick, onNavigate }) => {
  const privacySections = [
    {
      tag: 'SCOPE',
      title: 'Overview & Commitment to Transparency',
      paragraphs: [
        'This Privacy Policy explains how Yuguyu ("we", "our", or "us") collects, uses, and protects information when you visit yuguyu.com or join our Early Access waitlist while we build our personal AI health and fitness coach, screenless wearable, and Yuguyu Games.',
        'We aim to keep data collection minimal, transparent, and strictly aligned with what is needed to communicate product progress and improve this website.'
      ]
    },
    {
      tag: 'WAITLIST',
      title: 'Information You Voluntarily Provide',
      paragraphs: [
        'When you submit our Early Access form, you may choose to provide personal details so we can stay in touch as Yuguyu launches.'
      ],
      bullets: [
        'Full name and email address (required to contact you with updates and early access invitations).',
        'Optional phone number, health or fitness goals, and notes about what interests you in Yuguyu.',
        'Waitlist submissions are securely transmitted and stored through Formspree (formspree.io) strictly for managing early access outreach and product updates.'
      ]
    },
    {
      tag: 'ANALYTICS & HEATMAPS',
      title: 'Website Analytics, Cookies & Heatmaps',
      paragraphs: [
        'To understand how visitors explore yuguyu.com and improve layout, clarity, and mobile performance, we use privacy-standard web analytics tools:'
      ],
      bullets: [
        'Google Analytics 4 (Measurement ID: G-JFY7EXR5B4): Measures aggregate traffic sources, page views across sections, device types, general geographic region, and interaction events such as opening the Early Access modal.',
        'Microsoft Clarity: Generates anonymized click maps, scroll heatmaps, and session replays showing how visitors interact with page elements without collecting form passwords or waitlist inputs.',
        'Opt-Out Controls: You may disable or limit cookies and analytics scripts at any time through your browser privacy settings, content blockers, or the Google Analytics Opt-out Browser Add-on.'
      ]
    },
    {
      tag: 'DEVELOPMENT STAGE',
      title: 'Wearable & Coaching Health Data',
      paragraphs: [
        'Yuguyu’s screenless wearable and AI coaching mobile experience are currently in development and are not yet commercially released. This website does not collect live heart rate, sleep, recovery, meal photo, or wearable telemetry from visitors.',
        'Before any future app or hardware launch, clear in-product privacy notices, consent controls, and health data protections will govern biometric, activity, meal, and coaching conversation data.'
      ]
    },
    {
      tag: 'SHARING & RETENTION',
      title: 'How Information Is Shared and Retained',
      paragraphs: [
        'We never sell or rent your personal information to third parties. Information is shared only with essential service providers required to operate this website:'
      ],
      bullets: [
        'Website hosting and delivery (GitHub Pages).',
        'Early Access form intake and storage (Formspree).',
        'Aggregate site analytics and usability heatmaps (Google and Microsoft).',
        'Waitlist entries are retained only as long as necessary to share early access updates or until you request removal.'
      ]
    },
    {
      tag: 'AGE LIMIT',
      title: 'Children’s Privacy',
      paragraphs: [
        'This website and our Early Access waitlist are intended for individuals aged 13 and older (or the minimum digital consent age required in your jurisdiction). We do not knowingly collect personal information from children.'
      ]
    },
    {
      tag: 'YOUR RIGHTS',
      title: 'Your Privacy Rights & How to Contact Us',
      paragraphs: [
        'Depending on where you live, you may have the right to request access to, correction of, or deletion of personal information you submitted through our Early Access waitlist.',
        'To request removal of your waitlist entry or ask any privacy question, please contact us through our Early Access form or message @yuguyuhealth via our official Instagram, X, or LinkedIn links in the footer. We may update this Privacy Policy from time to time and will reflect any changes by updating the date at the top of this page.'
      ]
    }
  ];

  return (
    <div>
      <PageHeader
        tag="LEGAL // DATA PRIVACY"
        title="Privacy"
        highlight="Policy"
        description="How Yuguyu handles Early Access waitlist details, website analytics, and privacy transparency while we build."
        isMobile={isMobile}
        bgImage="/images/sensor_macro_detail.jpg"
      />
      <LegalDocumentSection
        isMobile={isMobile}
        lastUpdated="December 18, 2026"
        sections={privacySections}
        activeDoc="privacy"
        onNavigate={onNavigate}
        onCtaClick={onCtaClick}
      />
    </div>
  );
};

// 8. TERMS OF SERVICE PAGE
const TermsPage = ({ isMobile, onCtaClick, onNavigate }) => {
  const termsSections = [
    {
      tag: 'AGREEMENT',
      title: 'Acceptance of These Terms',
      paragraphs: [
        'Welcome to yuguyu.com. By accessing, browsing, or submitting information through this website, you agree to comply with and be bound by these Terms of Service and our Privacy Policy.',
        'If you do not agree with any part of these terms, please discontinue using the website.'
      ]
    },
    {
      tag: 'PRODUCT STAGE',
      title: 'Building Stage & Illustrative Previews',
      paragraphs: [
        'Yuguyu is currently designing and building a personal AI health and fitness coach, a screenless wearable, and Yuguyu Games. Feature descriptions, interactive coach dialogue concepts, sample meal or supplement logs, and signal tables shown on this site are illustrative previews only.',
        'Joining the Early Access waitlist expresses interest in future updates and invitations. It does not create a binding sale, reservation, guarantee of pricing, or commitment to deliver specific features on a fixed timeline.'
      ]
    },
    {
      tag: 'WELLNESS DISCLAIMER',
      title: 'General Fitness Information Only, Not Medical Advice',
      paragraphs: [
        'All text, examples, and concept insights presented on yuguyu.com are for general health, fitness, and informational purposes only. Yuguyu is not a medical provider and does not offer medical advice, diagnosis, treatment, or clinical monitoring.',
        'Always seek the advice of a qualified physician or healthcare provider before starting any new workout plan, dietary change, supplement routine, or wellness program, or if you have questions about a medical condition.'
      ]
    },
    {
      tag: 'ACCEPTABLE USE',
      title: 'Permitted Use of This Website',
      paragraphs: [
        'You agree to use yuguyu.com only for lawful, personal, or informational purposes. You must not:'
      ],
      bullets: [
        'Attempt to interfere with, disrupt, overload, or gain unauthorized access to the website or connected services.',
        'Submit automated spam, misleading contact information, or unauthorized third-party data through the Early Access form.',
        'Copy, scrape, mirror, or redistribute substantial portions of site content for competing or unlawful commercial use.'
      ]
    },
    {
      tag: 'INTELLECTUAL PROPERTY',
      title: 'Trademarks & Website Content',
      paragraphs: [
        'The Yuguyu name, wordmark, visual layout, original photography edits, interactive designs, and copy displayed on yuguyu.com are owned by or licensed to Yuguyu. Nothing in these Terms grants you ownership or commercial license rights over our brand assets.'
      ]
    },
    {
      tag: 'THIRD PARTIES',
      title: 'External Links & Third-Party Platforms',
      paragraphs: [
        'yuguyu.com links to external social media platforms (Instagram, X, LinkedIn) and relies on third-party infrastructure such as GitHub Pages, Formspree, Microsoft Clarity, and Google Analytics. Those third-party platforms operate under their own terms and privacy policies, and we are not responsible for external content or availability.'
      ]
    },
    {
      tag: 'LIABILITY & CHANGES',
      title: 'Disclaimers, Limitation of Liability & Updates',
      paragraphs: [
        'This website is provided on an "as is" and "as available" basis without warranties of any kind, whether express or implied. To the fullest extent permitted by applicable law, Yuguyu will not be liable for any indirect, incidental, consequential, or special damages arising out of your access to or use of this informational website.',
        'We may revise these Terms of Service at any time by updating this page and changing the Last Updated date. Continued use of the website after changes are posted constitutes acceptance of the updated Terms. Questions may be sent via our Early Access form or official @yuguyuhealth channels.'
      ]
    }
  ];

  return (
    <div>
      <PageHeader
        tag="LEGAL // WEBSITE TERMS"
        title="Terms of"
        highlight="Service"
        description="Terms governing your use of yuguyu.com, illustrative product previews, and the Early Access waitlist."
        isMobile={isMobile}
        bgImage="/images/athlete_gym_strength.jpg"
      />
      <LegalDocumentSection
        isMobile={isMobile}
        lastUpdated="December 18, 2026"
        sections={termsSections}
        activeDoc="terms"
        onNavigate={onNavigate}
        onCtaClick={onCtaClick}
      />
    </div>
  );
};

// Hash Router Helper
const getPageFromHash = () => {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase().trim();
  if (['band', 'wearable-band', 'hardware'].includes(hash)) return 'band';
  if (['coach', 'intelligence', 'ai-coach'].includes(hash)) return 'coach';
  if (['telemetry', 'telemetry-matrix', 'tracked-signals', 'metrics'].includes(hash)) return 'telemetry';
  if (['indices', 'calculated-indices', 'core-insights'].includes(hash)) return 'indices';
  if (['ecosystem', 'games', 'yuguyu-games', 'roadmap', 'hardware-roadmap', 'dual-ecosystem'].includes(hash)) return 'ecosystem';
  if (['privacy', 'privacy-policy', 'data-privacy'].includes(hash)) return 'privacy';
  if (['terms', 'terms-of-service', 'tos'].includes(hash)) return 'terms';
  return 'home';
};

// =====================================================================
// ROOT APPLICATION
// =====================================================================
const PAGE_SEO = {
  home: {
    title: "Yuguyu: Don't just track and read insights. Put your coach to work.",
    description: "Meet your personal AI health and fitness coach powered by a screenless wearable. Plan your routine, talk about your goals, and leave the tracking to Yuguyu."
  },
  coach: {
    title: "The Coach | Yuguyu Personal AI Health & Fitness Coach",
    description: "It starts with a conversation. Talk about your goals, daily meals, supplements, and lifestyle, and let your Yuguyu AI coach handle the planning and numbers."
  },
  band: {
    title: "The Band | Yuguyu Screenless Fitness Wearable",
    description: "Quietly working in the background. A screenless wearable that keeps your personal AI coach connected to your body without constant checking."
  },
  telemetry: {
    title: "Tracked Signals | Yuguyu Health & Activity Intelligence",
    description: "Quiet wearable signals paired with conversation context across sleep, recovery, heart metrics, workouts, and nutrition."
  },
  indices: {
    title: "Core Insights | Yuguyu Personalised Guidance",
    description: "Leave the numbers to your coach. Yuguyu follows your health metrics, spots meaningful patterns, and documents your fitness journey."
  },
  ecosystem: {
    title: "Yuguyu Games & Ecosystem | Designed for the Fitness Community",
    description: "Personal AI coach, screenless wearable, and Yuguyu Games, currently being designed and built for the fitness community."
  },
  privacy: {
    title: "Privacy Policy | Yuguyu",
    description: "How Yuguyu handles Early Access waitlist details, website analytics, heatmaps, and privacy transparency while we build."
  },
  terms: {
    title: "Terms of Service | Yuguyu",
    description: "Terms governing your use of yuguyu.com, illustrative product previews, and the Early Access waitlist."
  }
};

function App() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [isLightMode, setIsLightMode] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(getPageFromHash);

  useEffect(() => {
    if (isLightMode) {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, [isLightMode]);

  useEffect(() => {
    const handleHashChange = () => {
      const newPage = getPageFromHash();
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const seo = PAGE_SEO[currentPage] || PAGE_SEO.home;
    document.title = seo.title;

    const updateMeta = (selector, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', value);
    };
    updateMeta('meta[name="description"]', seo.description);
    updateMeta('meta[property="og:title"]', seo.title);
    updateMeta('meta[property="og:description"]', seo.description);
    updateMeta('meta[name="twitter:title"]', seo.title);
    updateMeta('meta[name="twitter:description"]', seo.description);

    const pagePath = currentPage === 'home' ? '/' : `/${currentPage}`;
    if (typeof window.clarity === 'function') {
      window.clarity('set', 'page', currentPage);
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: pagePath,
        page_title: seo.title
      });
    }
  }, [currentPage]);

  useEffect(() => {
    if (showContactModal) {
      if (typeof window.clarity === 'function') {
        window.clarity('event', 'open_early_access');
      }
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'open_early_access');
      }
    }
  }, [showContactModal]);

  const navigate = (pageId) => {
    window.location.hash = pageId === 'home' ? '/' : `/${pageId}`;
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'band':
        return <BandPage isMobile={isMobile} onCtaClick={() => setShowContactModal(true)} />;
      case 'coach':
        return <CoachPage isMobile={isMobile} onCtaClick={() => setShowContactModal(true)} />;
      case 'telemetry':
        return <TelemetryPage isMobile={isMobile} onCtaClick={() => setShowContactModal(true)} onNavigate={navigate} />;
      case 'indices':
        return <IndicesPage isMobile={isMobile} onCtaClick={() => setShowContactModal(true)} />;
      case 'ecosystem':
        return <EcosystemPage isMobile={isMobile} onCtaClick={() => setShowContactModal(true)} />;
      case 'privacy':
        return <PrivacyPage isMobile={isMobile} onCtaClick={() => setShowContactModal(true)} onNavigate={navigate} />;
      case 'terms':
        return <TermsPage isMobile={isMobile} onCtaClick={() => setShowContactModal(true)} onNavigate={navigate} />;
      case 'home':
      default:
        return <HomePage isMobile={isMobile} onCtaClick={() => setShowContactModal(true)} onNavigate={navigate} />;
    }
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: 'var(--bg-primary)', overflowX: 'clip' }}>
      <ScrollCinemaProgress />

      {/* Navigation */}
      <Navbar
        isMobile={isMobile}
        isLightMode={isLightMode}
        setIsLightMode={setIsLightMode}
        onContactClick={() => setShowContactModal(true)}
        currentPage={currentPage}
        onNavigate={navigate}
      />

      {/* Dynamic Page Content */}
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, scale: 0.992, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(6px)' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderCurrentPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer isMobile={isMobile} onNavigate={navigate} />

      {/* Early Access Form Modal */}
      <AnimatePresence>
        {showContactModal && (
          <ContactModal
            onClose={() => setShowContactModal(false)}
            isMobile={isMobile}
            onNavigate={navigate}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

const WrappedApp = () => (
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);

export default WrappedApp;
