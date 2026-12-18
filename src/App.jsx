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
// BIOMETRIC RADAR CONSOLE (Interactive Multi-Axis Telemetry)
// =====================================================================
const BiometricRadar = ({ isMobile }) => {
  const [activePreset, setActivePreset] = useState(0);

  const presets = [
    {
      name: "Routine On Track",
      tag: "STEADY",
      values: [0.92, 0.84, 0.78, 0.94, 0.88, 0.96],
      recovery: "STEADY",
      recoveryStatus: "ON PLAN",
      recoveryColor: "#22c55e",
      hrv: "Building",
      hrvDelta: "CONSISTENT HABIT",
      status: "STEADY",
    },
    {
      name: "Life Disrupted",
      tag: "ADAPT",
      values: [0.70, 0.96, 0.90, 0.65, 0.82, 0.86],
      recovery: "ADAPT",
      recoveryStatus: "PLAN ADJUSTED",
      recoveryColor: "var(--accent-orange)",
      hrv: "Flexing",
      hrvDelta: "KEEPING PROGRESS",
      status: "ADAPT",
    },
    {
      name: "Routine Experiment",
      tag: "TEST",
      values: [0.96, 0.45, 0.70, 0.98, 0.95, 0.94],
      recovery: "TEST",
      recoveryStatus: "FINDING FIT",
      recoveryColor: "#22c55e",
      hrv: "Learning",
      hrvDelta: "BODY RESPONSE",
      status: "TEST",
    }
  ];

  const current = presets[activePreset];

  const axes = [
    { label: "TRAINING", short: "TRAIN", angle: -Math.PI / 2 },
    { label: "SLEEP", short: "SLEEP", angle: -Math.PI / 6 },
    { label: "RECOVERY", short: "RECOV", angle: Math.PI / 6 },
    { label: "ADAPTATION", short: "ADAPT", angle: Math.PI / 2 },
    { label: "ROUTINES", short: "ROUTINE", angle: (5 * Math.PI) / 6 },
    { label: "CONSISTENCY", short: "CONSIST", angle: (-5 * Math.PI) / 6 },
  ];

  const cx = 220;
  const cy = 195;
  const maxR = 120;
  const rings = [0.25, 0.5, 0.75, 1.0];

  // Calculate polygon points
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
      <div className="radar-console" style={{ padding: isMobile ? '1rem' : '1.5rem', position: 'relative' }}>

        {/* 4 Corner HUD Brackets */}
        <div className="radar-corner-hud" style={{ top: '10px', left: '10px', borderTop: '2px solid var(--accent-red)', borderLeft: '2px solid var(--accent-red)' }} />
        <div className="radar-corner-hud" style={{ top: '10px', right: '10px', borderTop: '2px solid var(--accent-red)', borderRight: '2px solid var(--accent-red)' }} />
        <div className="radar-corner-hud" style={{ bottom: '10px', left: '10px', borderBottom: '2px solid var(--accent-red)', borderLeft: '2px solid var(--accent-red)' }} />
        <div className="radar-corner-hud" style={{ bottom: '10px', right: '10px', borderBottom: '2px solid var(--accent-red)', borderRight: '2px solid var(--accent-red)' }} />

        {/* Top Console Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', position: 'relative', zIndex: 10, flexWrap: 'wrap', gap: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="pulse-dot" style={{ width: '7px', height: '7px' }} />
            <span className="mono-tag" style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: isMobile ? '0.62rem' : '0.68rem' }}>
              SCREENLESS BAND // CONCEPT PREVIEW
            </span>
          </div>
          <div className="mono-tag" style={{ fontSize: isMobile ? '0.58rem' : '0.64rem', color: 'var(--text-tertiary)' }}>
            TRAINING • SLEEP • RECOVERY
          </div>
        </div>

        {/* SVG Canvas Stage */}
        <div style={{ position: 'relative', width: '100%', height: isMobile ? '265px' : '360px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

          {/* Animated 360 Radar Conic Sweep Beam */}
          <div className="radar-sweep-beam" />

          {/* Animated Concentric Ping Ring */}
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

            {/* Concentric Reference Rings */}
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

            {/* Coordinate Ring Percent Text */}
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

            {/* Spoke Axes & Labels */}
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

            {/* Animated Athlete Biometric Polygon */}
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

            {/* Polygon Node Vertices with Value Dots */}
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

            {/* Center Hub Core Display */}
            <circle cx={cx} cy={cy} r="28" fill="var(--bg-primary)" stroke="rgba(225, 29, 72, 0.4)" strokeWidth="1.5" />
            <text x={cx} y={cy - 2} textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800" fontFamily="var(--font-heading)">
              {current.recovery}
            </text>
            <text x={cx} y={cy + 10} textAnchor="middle" fill="var(--accent-red)" fontSize="7" fontWeight="700" fontFamily="var(--font-mono)">
              {current.status}
            </text>
          </svg>
        </div>

        {/* Bottom Console Controls */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid var(--border-light)',
          paddingTop: '0.75rem',
          marginTop: '0.25rem',
          position: 'relative',
          zIndex: 10,
          flexWrap: isMobile ? 'wrap' : 'nowrap',
          gap: '0.5rem'
        }}>
          <span className="mono-tag" style={{ color: 'var(--text-tertiary)', fontSize: '0.65rem' }}>
            PREVIEW STATE:
          </span>
          <div style={{ display: 'flex', gap: '6px' }}>
            {presets.map((p, idx) => {
              const isSel = activePreset === idx;
              return (
                <button
                  key={p.name}
                  onClick={() => setActivePreset(idx)}
                  style={{
                    padding: isMobile ? '7px 12px' : '4px 10px',
                    minHeight: isMobile ? '34px' : 'auto',
                    borderRadius: '6px',
                    background: isSel ? 'var(--accent-red)' : 'var(--bg-tertiary)',
                    color: isSel ? '#ffffff' : 'var(--text-secondary)',
                    border: `1px solid ${isSel ? 'var(--accent-crimson)' : 'var(--border-light)'}`,
                    fontSize: '0.72rem',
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

      {/* Floating Live Telemetry Badges (Responsive: stacked grid below console on mobile, floating on desktop) */}
      <div style={isMobile ? {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '0.65rem',
        marginTop: '0.75rem'
      } : { display: 'contents' }}>
        {/* Badge 1: Coach Mode */}
        <motion.div
          initial={{ opacity: 0, x: isMobile ? 0 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="glass-card"
          style={isMobile ? {
            padding: '0.75rem 0.85rem',
            borderRadius: '14px',
            background: 'rgba(10, 10, 15, 0.88)',
            border: `1px solid ${current.recoveryColor}`,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            minWidth: 0
          } : {
            position: 'absolute',
            top: '-20px',
            right: '-24px',
            padding: '0.85rem 1.25rem',
            borderRadius: '16px',
            background: 'rgba(10, 10, 15, 0.88)',
            backdropFilter: 'blur(16px)',
            border: `1px solid ${current.recoveryColor}`,
            boxShadow: '0 12px 30px rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            zIndex: 20,
            transition: 'border-color 0.4s ease'
          }}
        >
          <div style={{
            width: isMobile ? '30px' : '38px', height: isMobile ? '30px' : '38px', borderRadius: '50%',
            background: 'rgba(34, 197, 94, 0.1)', border: `2px solid ${current.recoveryColor}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
          }}>
            <Heart size={isMobile ? 14 : 18} color={current.recoveryColor} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="mono-tag" style={{ fontSize: isMobile ? '0.56rem' : '0.65rem' }}>AI COACH MODE</div>
            <div style={{ fontSize: isMobile ? '0.88rem' : '1.1rem', fontWeight: 700, color: current.recoveryColor, fontFamily: 'var(--font-heading)', lineHeight: 1.2 }}>
              {current.recovery}{' '}
              <span style={{ fontSize: isMobile ? '0.64rem' : '0.75rem', color: 'var(--text-secondary)', fontWeight: 400, display: isMobile ? 'block' : 'inline' }}>
                {current.recoveryStatus}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Badge 2: Band Focus */}
        <motion.div
          initial={{ opacity: 0, x: isMobile ? 0 : -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="glass-card"
          style={isMobile ? {
            padding: '0.75rem 0.85rem',
            borderRadius: '14px',
            background: 'rgba(10, 10, 15, 0.88)',
            border: '1px solid rgba(147, 51, 234, 0.35)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            minWidth: 0
          } : {
            position: 'absolute',
            bottom: '-25px',
            left: '-24px',
            padding: '0.85rem 1.25rem',
            borderRadius: '16px',
            background: 'rgba(10, 10, 15, 0.88)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(147, 51, 234, 0.35)',
            boxShadow: '0 12px 30px rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            zIndex: 20
          }}
        >
          <div style={{
            width: isMobile ? '30px' : '38px', height: isMobile ? '30px' : '38px', borderRadius: '50%',
            background: 'rgba(147, 51, 234, 0.1)', border: '2px solid var(--accent-purple)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
          }}>
            <Activity size={isMobile ? 14 : 18} color="var(--accent-purple)" />
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="mono-tag" style={{ fontSize: isMobile ? '0.56rem' : '0.65rem' }}>BAND FOCUS</div>
            <div style={{ fontSize: isMobile ? '0.88rem' : '1.1rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)', lineHeight: 1.2 }}>
              {current.hrv}{' '}
              <span style={{ fontSize: isMobile ? '0.64rem' : '0.75rem', color: 'var(--accent-red)', fontWeight: 600, display: isMobile ? 'block' : 'inline' }}>
                {current.hrvDelta}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// =====================================================================
// 2. HERO SECTION : Product Led Positioning
// =====================================================================
const HeroSection = ({ isMobile, onCtaClick, onExploreBand }) => {
  return (
    <section
      id="hero"
      style={{
        minHeight: isMobile ? 'auto' : '100vh',
        paddingTop: isMobile ? '5.75rem' : '10.5rem',
        paddingBottom: isMobile ? '3rem' : '6rem',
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
          gridTemplateColumns: isMobile ? 'minmax(0, 1fr)' : '1.1fr 0.9fr',
          gap: isMobile ? '2.25rem' : '4rem',
          alignItems: 'center'
        }}>

          {/* Left Narrative - Directly immersed in the cinematic background */}
          <div style={{ minWidth: 0 }}>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <span className="label-tag" style={{
                background: 'rgba(225, 29, 72, 0.08)',
                color: 'var(--accent-red)',
                border: '1px solid rgba(225, 29, 72, 0.25)'
              }}>
                <span className="pulse-dot" style={{ marginRight: '6px' }} />
                <span>BUILDING // SCREENLESS BAND + AI COACH + YUGUYU GAMES</span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24, scale: 0.985, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.05, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ marginBottom: '1.5rem', lineHeight: 1.04, filter: 'drop-shadow(0 6px 28px rgba(0, 0, 0, 0.75))' }}
            >
              Be your healthiest,{' '}
              <span className="text-gradient-accent">
                even when you're not consistent.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                fontSize: isMobile ? '1.05rem' : '1.22rem',
                maxWidth: '580px',
                marginBottom: '2.25rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.7
              }}
            >
              Yuguyu is building a <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>screenless band</strong> and an <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>AI coach</strong> that adapts when life breaks your plan.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '1rem', alignItems: isMobile ? 'stretch' : 'center', marginBottom: '2.5rem' }}
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onCtaClick}
                className="btn btn-accent"
                style={{ padding: '0.95rem 2.2rem', fontSize: '1rem' }}
              >
                Get Early Access <ArrowRight size={17} style={{ marginLeft: '8px' }} />
              </motion.button>

              <button
                type="button"
                onClick={(e) => { e.preventDefault(); if (onExploreBand) onExploreBand(); }}
                className="btn btn-secondary"
                style={{ padding: '0.95rem 1.8rem', fontSize: '1rem', textAlign: 'center', cursor: 'pointer' }}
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
                marginBottom: '2rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                <img
                  src="/images/athlete_gym_strength.jpg"
                  alt="Strength Athlete in Cohort"
                  style={{ width: isMobile ? '32px' : '38px', height: isMobile ? '32px' : '38px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--bg-primary)' }}
                />
                <img
                  src="/images/athlete_training_run.jpg"
                  alt="Endurance Athlete in Cohort"
                  style={{ width: isMobile ? '32px' : '38px', height: isMobile ? '32px' : '38px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--bg-primary)', marginLeft: '-10px' }}
                />
                <img
                  src="/images/sleep_recovery_rest.jpg"
                  alt="Recovery Athlete in Cohort"
                  style={{ width: isMobile ? '32px' : '38px', height: isMobile ? '32px' : '38px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--bg-primary)', marginLeft: '-10px' }}
                />
                <img
                  src="/images/nutrition_fuel_prep.jpg"
                  alt="Performance Nutritionist in Cohort"
                  style={{ width: isMobile ? '32px' : '38px', height: isMobile ? '32px' : '38px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--bg-primary)', marginLeft: '-10px' }}
                />
              </div>
              <div style={{ fontSize: isMobile ? '0.8rem' : '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.4, minWidth: 0, flex: 1 }}>
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Currently Building:</span> Screenless band, adaptive AI coach & upcoming Yuguyu Games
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
                paddingTop: '1.25rem',
                maxWidth: '520px'
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div className="mono-val" style={{ fontSize: isMobile ? '1rem' : '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  The Coach
                </div>
                <div className="mono-tag" style={{ fontSize: '0.64rem', marginTop: '2px' }}>
                  Adapts When Plans Break
                </div>
              </div>

              <div style={{ minWidth: 0 }}>
                <div className="mono-val" style={{ fontSize: isMobile ? '1rem' : '1.25rem', fontWeight: 700, color: 'var(--accent-red)' }}>
                  The Band
                </div>
                <div className="mono-tag" style={{ fontSize: '0.64rem', marginTop: '2px' }}>
                  Screenless • Coming
                </div>
              </div>

              <div style={{ minWidth: 0 }}>
                <div className="mono-val" style={{ fontSize: isMobile ? '1rem' : '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Yuguyu Games
                </div>
                <div className="mono-tag" style={{ fontSize: '0.64rem', marginTop: '2px' }}>
                  For The Community • Coming
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Hardware / Radar Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative', minWidth: 0 }}
          >
            <BiometricRadar isMobile={isMobile} />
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
    { label: 'THE COACH', val: 'ADAPTS WHEN LIFE BREAKS YOUR PLAN', status: 'BUILDING' },
    { label: 'THE BAND', val: 'SCREENLESS TRAINING, SLEEP & RECOVERY', status: 'COMING' },
    { label: 'YUGUYU GAMES', val: 'DESIGNED FOR THE FITNESS COMMUNITY', status: 'COMING' },
    { label: 'ROUTINES', val: 'EXPERIMENT TO FIND WHAT WORKS', status: 'BUILDING' },
    { label: 'CONSISTENCY', val: 'KEEP PROGRESS IN INCONSISTENT TIMES', status: 'BUILDING' },
    { label: 'FOCUS', val: 'ZERO SCREENS OR DISTRACTIONS', status: 'COMING' },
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
    { icon: <Activity size={22} />, title: "Rigid Plans", subtitle: "Built for ideal schedules", stat: "Breaks easily", tag: "INFLEXIBLE" },
    { icon: <Utensils size={22} />, title: "Generic Routines", subtitle: "No room to experiment", stat: "Ignores your body", tag: "ONE SIZE" },
    { icon: <Watch size={22} />, title: "Noisy Screens", subtitle: "Alerts, pings, and clutter", stat: "Constant distraction", tag: "NOISY" },
    { icon: <MoonIcon size={22} />, title: "Inconsistent Weeks", subtitle: "Travel, work, and life shifts", stat: "Lost momentum", tag: "RESTARTS" },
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
              01 // WHY FITNESS PLANS BREAK
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ marginTop: '0.75rem', marginBottom: '1.25rem' }}>
              Life isn't consistent.<br />
              <span className="text-gradient">Your fitness plan should adapt.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{ fontSize: isMobile ? '1.02rem' : '1.18rem', maxWidth: '620px', margin: '0 auto' }}>
              Most fitness apps expect perfect weeks. When work, travel, or life interrupts your routine, rigid plans break and people lose progress.
              <strong style={{ color: 'var(--text-primary)' }}> Yuguyu is building a system designed for inconsistent times.</strong>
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
              WHAT WE ARE BUILDING
            </span>
            <h3 style={{ fontSize: isMobile ? '1.35rem' : '1.75rem', marginBottom: '1rem' }}>
              A Fitness Ecosystem Built for Real Life.
            </h3>
            <p style={{ fontSize: isMobile ? '0.95rem' : '1.08rem', color: 'var(--text-secondary)', maxWidth: '660px', margin: '0 auto', lineHeight: 1.7 }}>
              Yuguyu is building a screenless band and an AI coach that helps you experiment with your routines to find what works for your body, adapts when life breaks your plan, and Yuguyu Games, currently being designed and built for the fitness community.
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
              The Screenless Band.<br />
              <span className="text-gradient-accent">Built Without Distractions.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{ fontSize: isMobile ? '1.02rem' : '1.18rem', maxWidth: '640px', margin: '0 auto' }}>
              A screenless band that tracks your training, sleep and recovery without distractions.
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
                    01 // ECOSYSTEM SYNC
                  </span>
                  <span className="mono-tag" style={{ background: 'var(--bg-tertiary)', padding: '3px 9px', borderRadius: '4px' }}>
                    BUILDING
                  </span>
                </div>

                <h3 style={{ fontSize: isMobile ? '1.35rem' : '1.65rem', marginBottom: '0.85rem' }}>
                  Connect With Your Routines
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '1.75rem' }}>
                  Yuguyu is being built to fit seamlessly into your daily habits and existing trackers while our screenless band is in development, bringing training, sleep, and recovery signals together for your AI coach.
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
                        ECOSYSTEM SYNC
                      </div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#10B981', letterSpacing: '-0.01em' }}>
                        Building <span style={{ fontSize: '0.68rem', fontWeight: 600, color: 'var(--text-secondary)' }}>WEARABLE BRIDGE</span>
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
                        CORE FOCUS
                      </div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.01em' }}>
                        Adaptive <span style={{ fontSize: '0.68rem', fontWeight: 600, color: 'var(--accent-red)' }}>COACHING</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tag Pills */}
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
                <span className="mono-tag" style={{ background: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px' }}>
                  APPLE HEALTH
                </span>
                <span className="mono-tag" style={{ background: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px' }}>
                  WHOOP
                </span>
                <span className="mono-tag" style={{ background: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px' }}>
                  OURA RING
                </span>
                <span className="mono-tag" style={{ background: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px' }}>
                  GARMIN CONNECT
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
                  The Upcoming Screenless Band
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '1.75rem' }}>
                  Yuguyu is building a screenless band that tracks your training, sleep and recovery without distractions, with no glowing screen, no buzzing alerts, and built for everyday wear.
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
                Designed for Training, Sleep, and Recovery.
              </h3>
            </Reveal>
            <Reveal delay={0.12}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.6 }}>
                A screenless band that tracks your training, sleep and recovery without distractions, coming soon as part of the Yuguyu ecosystem.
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
                      Training Without Screens
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                      A low profile strap designed for workouts and everyday movement with zero fragile displays or buzzing notifications pulling your attention away.
                    </p>
                  </div>
                  <div className="mono-tag" style={{ color: 'var(--text-tertiary)', fontSize: '0.68rem', marginTop: '1.25rem', borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem' }}>
                    WORKOUT TRACKING • ZERO DISTRACTIONS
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
                      Rest Without Digital Noise
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                      Screenless design keeps bright screens and notifications out of your bedroom while quietly tracking sleep patterns overnight.
                    </p>
                  </div>
                  <div className="mono-tag" style={{ color: 'var(--text-tertiary)', fontSize: '0.68rem', marginTop: '1.25rem', borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem' }}>
                    SLEEP TRACKING • NO GLOWING SCREENS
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
                      Recovery Across Busy Days
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                      Tracks recovery signals continuously so the AI coach knows when to push and when to adapt your routine during inconsistent weeks.
                    </p>
                  </div>
                  <div className="mono-tag" style={{ color: 'var(--text-tertiary)', fontSize: '0.68rem', marginTop: '1.25rem', borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem' }}>
                    RECOVERY SIGNALS • ADAPTIVE INPUT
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
              title: "Zero Screens. Zero Distractions.",
              desc: "Traditional smartwatches pull your focus with emails, texts, and alarms. Yuguyu is building a screenless band that stays quietly in the background while you live and train.",
              icon: <Watch size={20} color="var(--accent-red)" />
            },
            {
              title: "Built for Everyday Consistency",
              desc: "Designed to be comfortable enough for workouts, busy workdays, and sleep so your training, sleep, and recovery data stays continuous even during inconsistent weeks.",
              icon: <Shield size={20} color="var(--accent-red)" />
            },
            {
              title: "Connected to Your AI Coach",
              desc: "Signals tracked by the band feed directly into your AI coach, helping you experiment with routines and adapt when life breaks your plan.",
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
                Follow the Build & Get Early Access
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: 0 }}>
                Yuguyu is building a screenless band, an adaptive AI coach, and Yuguyu Games.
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
      headline: 'Heart and Recovery Dynamics',
      purpose: 'Understand cardiovascular trends, training response, stress, and recovery against your own baseline so the AI coach can adapt when life interrupts your routine.',
      metrics: [
        { name: 'Heart Rate (HR)', desc: 'Continuous beats per minute tracking across daily life and workouts', sample: 'COMING' },
        { name: 'Resting Heart Rate (RHR)', desc: 'Overnight resting pulse to spot strain and recovery shifts', sample: 'COMING' },
        { name: 'Heart Rate Variability (HRV)', desc: 'Recovery trend signal compared to your personal baseline', sample: 'COMING' },
        { name: 'Exercise Heart Rate', desc: 'Cardiovascular effort across strength, running, and conditioning', sample: 'COMING' },
        { name: 'Post Workout Recovery', desc: 'How quickly your heart rate settles after training sessions', sample: 'COMING' },
        { name: 'Aerobic Fitness Trend', desc: 'Long term cardiovascular capacity tracking over time', sample: 'BUILDING' },
      ],
      aiInterpretation: 'We are building the AI coach to track how your cardiovascular recovery responds to each routine experiment, and scale intensity automatically when sleep or stress breaks your week.'
    },
    {
      id: 'sleep',
      name: 'Sleep & Recovery',
      icon: <MoonIcon size={18} />,
      source: 'BAND + APP (BUILDING)',
      sourceType: 'hybrid',
      headline: 'Rest Consistency & Recovery',
      purpose: 'Combines overnight sleep signals with training load and how you feel so your coach knows whether to push, experiment, or adjust when sleep gets short.',
      metrics: [
        { name: 'Total Sleep Duration', desc: 'Time asleep minus wake interruptions, tracked without a screen', sample: 'COMING' },
        { name: 'Sleep & Wake Timing', desc: 'How consistent your sleep window stays across busy weeks', sample: 'COMING' },
        { name: 'Sleep Consistency', desc: 'Patterns across weekdays, travel, and disrupted schedules', sample: 'BUILDING' },
        { name: 'Sleep Efficiency', desc: 'Time spent asleep relative to time in bed', sample: 'COMING' },
        { name: 'Sleep Latency', desc: 'How long it takes to wind down and fall asleep', sample: 'COMING' },
        { name: 'Sleep Interruptions', desc: 'Overnight restlessness and wake events', sample: 'COMING' },
        { name: 'Sleep Stages', desc: 'Estimated light, deep, and REM sleep breakdown', sample: 'COMING' },
        { name: 'Daily Recovery Readiness', desc: 'Overall readiness estimate guiding today’s plan', sample: 'BUILDING' },
        { name: 'Reported Muscle Soreness', desc: 'Quick check in logged in the Yuguyu app', sample: 'BUILDING' },
      ],
      aiInterpretation: 'When travel, late nights, or busy schedules cut sleep short, the coach we are building adapts your workout so you stay healthy without losing progress.'
    },
    {
      id: 'activity',
      name: 'Activity & Movement',
      icon: <Activity size={18} />,
      source: 'THE BAND (COMING)',
      sourceType: 'wearable',
      headline: 'Daily Movement & Training Load',
      purpose: 'Track how much you move outside the gym as well as during workouts, helping you see how daily movement affects your energy and recovery.',
      metrics: [
        { name: 'Daily Step Count', desc: 'Total daily walking and movement volume', sample: 'COMING' },
        { name: 'Distance Travelled', desc: 'Total distance covered across training and daily life', sample: 'COMING' },
        { name: 'Active Minutes', desc: 'Time spent in moderate to vigorous movement', sample: 'COMING' },
        { name: 'Sedentary Time', desc: 'Periods of sitting during workdays and travel', sample: 'BUILDING' },
        { name: 'Active Energy', desc: 'Movement energy expenditure across workouts and daily activity', sample: 'COMING' },
        { name: 'Baseline Energy', desc: 'Estimated daily baseline energy needs', sample: 'BUILDING' },
        { name: 'Workout Detection', desc: 'Automatic recognition of walking, running, and training sessions', sample: 'COMING' },
        { name: 'Route & Pace (Connected)', desc: 'Outdoor pace and distance via connected phone', sample: 'BUILDING' },
      ],
      aiInterpretation: 'High activity workdays or long travel days add real load. Yuguyu is building models that factor daily movement into your workout plan automatically.'
    },
    {
      id: 'workout',
      name: 'Workout Performance',
      icon: <Target size={18} />,
      source: 'YUGUYU APP (BUILDING)',
      sourceType: 'app',
      headline: 'Training Routines & Adaptation',
      purpose: 'Experiment with your routines to find what works for your body. When life breaks your plan, the coach adapts sets, volume, and schedule so you don’t lose progress.',
      metrics: [
        { name: 'Exercises, Sets, Reps & Weights', desc: 'Flexible logging for strength, conditioning, and bodyweight sessions', sample: 'BUILDING' },
        { name: 'Training Volume', desc: 'Total workload across sessions and weeks', sample: 'BUILDING' },
        { name: 'Personal Milestones', desc: 'Tracking strength and conditioning progress over time', sample: 'COMING' },
        { name: 'Workout Duration', desc: 'Session length adapted to the time you actually have', sample: 'BUILDING' },
        { name: 'Routine Experiments', desc: 'Compare splits, exercises, and schedules to see what fits your body', sample: 'BUILDING' },
        { name: 'Effort & RPE', desc: 'How hard a session felt alongside recovery data', sample: 'BUILDING' },
        { name: 'Training Consistency', desc: 'Tracks consistency across calm and disrupted weeks', sample: 'BUILDING' },
      ],
      aiInterpretation: 'Miss two days because of work? The AI coach adjusts your split and session volume instead of forcing a rigid schedule, keeping your long term progress intact.'
    },
    {
      id: 'respiratory',
      name: 'Respiratory & Baseline',
      icon: <Wind size={18} />,
      source: 'THE BAND (COMING)',
      sourceType: 'wearable',
      headline: 'Recovery Markers & Baseline Shifts',
      purpose: 'Adds quiet overnight context to your recovery so the AI coach can spot when your body needs lighter training before burnout hits. Estimates, not medical testing.',
      metrics: [
        { name: 'Respiratory Rate', desc: 'Breathing rate trends during overnight sleep', sample: 'COMING' },
        { name: 'Blood Oxygen (SpO₂)', desc: 'Estimated oxygen saturation trends via optical sensing', sample: 'COMING' },
        { name: 'Overnight Skin Temperature', desc: 'Shifts relative to your own baseline during rest', sample: 'COMING' },
        { name: 'Future Sensor Expansion', desc: 'Additional biometric capabilities explored on our roadmap', sample: 'COMING' },
      ],
      aiInterpretation: 'When overnight baseline shifts suggest extra strain, the coach we are building dials back intensity early so one rough week does not derail your consistency.'
    },
    {
      id: 'nutrition',
      name: 'Nutrition & Body Comp',
      icon: <Utensils size={18} />,
      source: 'YUGUYU APP (BUILDING)',
      sourceType: 'app',
      headline: 'Fueling, Habits & Body Trends',
      purpose: 'Connects simple nutrition and habit logging with your training and recovery so you can see how fueling affects your energy and performance.',
      metrics: [
        { name: 'Daily Intake', desc: 'Simple meal logging built for busy schedules', sample: 'BUILDING' },
        { name: 'Protein, Carbs & Fat', desc: 'Macronutrient patterns paired with training load', sample: 'BUILDING' },
        { name: 'Hydration & Fiber', desc: 'Everyday recovery and digestion habits', sample: 'BUILDING' },
        { name: 'Meal Timing', desc: 'Experimenting with eating windows around workouts and sleep', sample: 'BUILDING' },
        { name: 'Energy Balance', desc: 'Intake context paired with daily activity', sample: 'BUILDING' },
        { name: 'Weight Trend', desc: 'Rolling trend view without day to day noise', sample: 'BUILDING' },
        { name: 'Body Composition', desc: 'Optional trends via compatible smart scales', sample: 'COMING' },
      ],
      aiInterpretation: 'Experiment with pre workout fueling or evening meal timing and let the coach highlight what actually improves your sleep and training recovery.'
    },
    {
      id: 'stress',
      name: 'Stress & Check Ins',
      icon: <Smile size={18} />,
      source: 'APP + BAND (BUILDING)',
      sourceType: 'hybrid',
      headline: 'Life Context & Recovery Check Ins',
      purpose: 'Combines quick check ins about schedule disruptions, mood, and soreness with band signals so the AI coach understands real life, not just gym numbers.',
      metrics: [
        { name: 'Physiological Stress', desc: 'Autonomic strain patterns inferred from heart and recovery signals', sample: 'COMING' },
        { name: 'Mood & Energy Check In', desc: 'Fast daily check in inside the Yuguyu app', sample: 'BUILDING' },
        { name: 'Schedule Disruptions', desc: 'Log travel, late nights, or busy days so plans adapt', sample: 'BUILDING' },
        { name: 'Muscle Soreness', desc: 'Quick feedback on how your body feels before training', sample: 'BUILDING' },
        { name: 'Routine Adherence', desc: 'Experiment tracking across inconsistent weeks', sample: 'BUILDING' },
        { name: 'Caffeine & Alcohol Timing', desc: 'See how late caffeine or alcohol affects your sleep and recovery', sample: 'BUILDING' },
        { name: 'Wellness Notes', desc: 'Context when you feel run down so the coach scales back', sample: 'BUILDING' },
      ],
      aiInterpretation: 'Life happens. Logging a hectic week tells the coach to shift into maintenance mode so you keep moving forward without guilt or burnout.'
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
              02 // SIGNALS WE ARE BUILDING
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ marginTop: '0.75rem', marginBottom: '1.25rem' }}>
              Signals that power<br />
              <span className="text-gradient">adaptation and experimentation.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{ fontSize: isMobile ? '1rem' : '1.15rem' }}>
              Explore the training, sleep, recovery, and lifestyle signals we are building into Yuguyu so your AI coach can adapt when life breaks your plan.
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
                  YUGUYU AI COACH // HOW IT ADAPTS (COMING)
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
      title: 'Daily Recovery Readiness',
      score: 'BUILDING',
      status: 'Recovery Synthesis',
      color: '#22c55e',
      desc: 'Combines overnight sleep, heart rate recovery signals, recent training strain, and how you feel in the morning.',
      impact: 'Helps the AI coach decide whether to push your session, run an experiment, or scale back so you keep momentum.'
    },
    {
      num: '02',
      title: 'Sleep & Routine Consistency',
      score: 'COMING',
      status: 'Circadian Patterns',
      color: 'var(--accent-purple)',
      desc: 'Tracks sleep duration, timing shifts, and how irregular schedules affect your next day energy and focus.',
      impact: 'Guides realistic sleep and training adjustments when work, travel, or life interrupts your normal rhythm.'
    },
    {
      num: '03',
      title: 'Adaptive Training Load',
      score: 'BUILDING',
      status: 'Dynamic Replanning',
      color: 'var(--accent-red)',
      desc: 'Weighs recent workout volume, soreness, and recovery capacity against what your upcoming week actually looks like.',
      impact: 'Automatically adjusts sets, intensity, and timing when life breaks your plan so you do not lose progress.'
    },
    {
      num: '04',
      title: 'Routine Experiment Fit',
      score: 'BUILDING',
      status: 'Body Response',
      color: 'var(--accent-orange)',
      desc: 'Compares how different workout splits, times of day, and fueling habits affect your recovery and consistency.',
      impact: 'Helps you experiment with your routines to discover what genuinely works for your body.'
    },
    {
      num: '05',
      title: 'Long Term Momentum',
      score: 'COMING',
      status: 'Consistent Progress',
      color: '#06b6d4',
      desc: 'Follows your multi week training consistency across calm and chaotic weeks as your routines evolve.',
      impact: 'Keeps you progressing through inconsistent times without losing momentum.'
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
              03 // ADAPTIVE INTELLIGENCE
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ marginTop: '0.75rem', marginBottom: '1.25rem' }}>
              The 5 signals Yuguyu connects<br />
              <span className="text-gradient">to adapt your plan.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{ fontSize: isMobile ? '1rem' : '1.15rem' }}>
              Instead of drowning you in raw charts, we are building five core signals that help you experiment with routines and adapt when life breaks your plan.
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
    { priority: 'Core', tier: 'Building', metric: 'Optical Heart Rate', use: 'Heart rate trends during training and daily recovery', badgeClass: 'badge-essential' },
    { priority: 'Core', tier: 'Building', metric: 'HRV (Overnight Recovery)', use: 'Recovery baseline to guide when the AI coach adapts your plan', badgeClass: 'badge-essential' },
    { priority: 'Core', tier: 'Building', metric: 'Motion & Activity Tracking', use: 'Training, movement, and sleep pattern detection without a screen', badgeClass: 'badge-essential' },
    { priority: 'Core', tier: 'Building', metric: 'Resting Heart Rate', use: 'Overnight resting pulse to monitor recovery across busy weeks', badgeClass: 'badge-essential' },
    { priority: 'Planned', tier: 'Coming', metric: 'Skin Temperature Trends', use: 'Overnight baseline shifts signaling extra fatigue or strain', badgeClass: 'badge-high' },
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
              Band, Coach, and Yuguyu Games.<br />
              <span className="text-gradient">One connected fitness ecosystem.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{ fontSize: isMobile ? '1rem' : '1.15rem' }}>
              Yuguyu brings together a screenless band, an AI coach that adapts when life breaks your plan, and Yuguyu Games, currently being designed and built for the fitness community.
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
                  <span className="mono-tag">EXPERIMENT & ADAPT</span>
                </div>
                <h3 style={{ fontSize: '1.4rem', margin: 0 }}>The AI Coach & App</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  Experiment with your routines to find what works for your body. When life breaks your plan, the coach adapts it so you don't lose progress.
                </p>
                <ul style={{ margin: '0.25rem 0 0 0', paddingLeft: '1.2rem', color: 'var(--text-tertiary)', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <li>Routine experiments tailored to your schedule</li>
                  <li>Instant plan adaptations during busy weeks</li>
                  <li>Workouts, sets, reps & simple habit check ins</li>
                  <li>Fueling and soreness context</li>
                  <li>Progress continuity without starting over</li>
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
                  <span className="mono-tag">ZERO DISTRACTIONS</span>
                </div>
                <h3 style={{ fontSize: '1.4rem', margin: 0 }}>The Screenless Band</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  A screenless band that tracks your training, sleep and recovery without distractions.
                </p>
                <ul style={{ margin: '0.25rem 0 0 0', paddingLeft: '1.2rem', color: 'var(--text-tertiary)', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <li>No screen, no texts, no buzzing notifications</li>
                  <li>Training effort and daily movement tracking</li>
                  <li>Overnight sleep duration and consistency</li>
                  <li>Recovery trends fed directly to your coach</li>
                  <li>Built for comfortable everyday wear</li>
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
              What We Are Building Into the Band
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Yuguyu is at an early building stage, focusing on reliable training, sleep, and recovery tracking without screen distractions.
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
              <strong>Transparency:</strong> Yuguyu is currently building its screenless band, adaptive AI coach, and upcoming Yuguyu Games. Wellness and recovery insights are designed for general fitness guidance and are not medical diagnoses.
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
      label: "Life Breaks Your Plan",
      athleteImage: "/images/athlete_gym_strength.jpg",
      athleteName: "Concept Scenario 01",
      athleteRole: "Travel & Busy Work Week",
      athleteState: "Schedule Disrupted • Concept",
      query: "Work travel took over this week and I missed planned sessions. How do I keep from losing progress?",
      analysis: [
        "Your planned training split broke due to travel and limited gym access.",
        "Rather than restarting from scratch, the coach adjusts expectations to fit your actual week.",
        "Shorter, focused sessions protect your habit and conditioning during inconsistent days."
      ],
      directive: "Adapting your week to two shorter bodyweight or hotel sessions and prioritizing sleep recovery. When your schedule settles, your regular routine picks up seamlessly without lost progress."
    },
    {
      label: "Low Sleep & Recovery",
      athleteImage: "/images/sleep_recovery_rest.jpg",
      athleteName: "Concept Scenario 02",
      athleteRole: "Rough Night & High Stress",
      athleteState: "Recovery Low • Concept",
      query: "I barely slept and feel drained today, even though I had a heavy workout scheduled. What should I do?",
      analysis: [
        "Overnight sleep and recovery signals from the band show your body needs a lighter day.",
        "Forcing a rigid heavy workout today raises fatigue and makes tomorrow harder to stick to.",
        "Scaling intensity preserves consistency across the rest of your week."
      ],
      directive: "Swapping today's hard workout for light movement and mobility. Your harder session shifts to later in the week once recovery rebounds."
    },
    {
      label: "Routine Experiment",
      athleteImage: "/images/nutrition_fuel_prep.jpg",
      athleteName: "Concept Scenario 03",
      athleteRole: "Testing What Works",
      athleteState: "Experiment Active • Concept",
      query: "I want to figure out whether morning workouts or evening workouts work better for my energy and sleep.",
      analysis: [
        "You are running a structured routine experiment comparing morning vs. evening sessions.",
        "The screenless band tracks your training effort, sleep quality, and recovery across both.",
        "Patterns across your own body show which schedule helps you feel and perform better."
      ],
      directive: "Stay with evening workouts for this block while the band monitors sleep and recovery. Next week, we compare how your body responded so you can choose what works best."
    },
    {
      label: "Returning After a Break",
      athleteImage: "/images/athlete_training_run.jpg",
      athleteName: "Concept Scenario 04",
      athleteRole: "Restarting After Time Off",
      athleteState: "Easing Back In • Concept",
      query: "I was away from training for two weeks. How do I get back into my routine without burning out?",
      analysis: [
        "Your recent training load dropped during time away from your normal schedule.",
        "Jumping straight back into peak volume often causes soreness and another break in consistency.",
        "The coach builds a lighter ramp back up based on how your body responds."
      ],
      directive: "Starting with two moderate full body sessions this week while tracking sleep and recovery, then gradually rebuilding volume as your routine settles."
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
              05 // BUILDING THE COACH
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{ marginTop: '0.75rem', marginBottom: '1.25rem' }}>
              Experiment with your routines.<br />
              <span className="text-gradient">Adapt when life happens.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{ fontSize: isMobile ? '1rem' : '1.15rem' }}>
              Talk to the coach about your day, your goals, and what's happening in your life. Experiment with your routines to find what works for your body, and when life breaks your plan, the coach adapts it so you don't lose progress.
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
                  lineHeight: 1.25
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
                  YUGUYU ADAPTIVE COACH // CONCEPT PREVIEW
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
                      → ADAPTED PLAN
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
            Be your healthiest,<br />
            even when you're<br />
            <span className="text-gradient-accent">not consistent.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p style={{
            fontSize: isMobile ? '1.05rem' : '1.25rem',
            color: 'var(--text-secondary)',
            maxWidth: '640px', margin: '0 auto 2.5rem auto',
            lineHeight: 1.7
          }}>
            Yuguyu is building a screenless band, an AI coach that adapts when life breaks your plan, and Yuguyu Games, currently being designed and built for the fitness community.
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
const ContactModal = ({ onClose, isMobile }) => {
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
            Yuguyu is building a screenless band, an AI coach that adapts when life breaks your plan, and Yuguyu Games. Join to follow updates and get early access as it comes together.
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
              Thank you for joining. We will share updates as we build the AI coach, the screenless band, and upcoming Yuguyu Games.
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
                WHAT WOULD YOU EXPERIMENT WITH?
              </label>
              <input
                id="modal-focus"
                name="focus"
                type="text"
                value={formData.focus}
                onChange={e => setFormData({ ...formData, focus: e.target.value })}
                placeholder="e.g. Staying consistent during busy weeks, sleep & recovery"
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
                placeholder="e.g. Interested in the screenless band, adaptive AI coach, or Yuguyu Games..."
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
            <p style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)', textAlign: 'center', margin: 0 }}>
              No spam. We will share updates as we build Yuguyu.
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
            A fitness ecosystem with a screenless band, an AI coach that adapts when your routine breaks, and Yuguyu Games, being designed and built for the fitness community.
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
            <a href="#/coach" onClick={(e) => { e.preventDefault(); onNavigate('coach'); }} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>How The Coach Adapts</a>
            <a href="#" onClick={(e) => { e.preventDefault(); alert("Privacy Policy: Yuguyu is committed to protecting user biometric and routine data."); }} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Data Privacy</a>
            <a href="#" onClick={(e) => { e.preventDefault(); alert("Terms: Yuguyu is building a fitness ecosystem for wellness and training guidance, not medical diagnosis."); }} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Terms of Service</a>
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
          EXPERIMENT WITH ROUTINES // ADAPT WHEN LIFE HAPPENS // YUGUYU GAMES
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
      desc: "Experiment with your routines to find what works for your body. When life breaks your plan, the coach adapts it so you don't lose progress.",
      icon: <Brain size={24} color="var(--accent-red)" />,
      badge: 'BUILDING',
      cta: 'Explore The Coach'
    },
    {
      id: 'band',
      tag: 'SECTION 02 // COMING',
      title: 'The Band',
      desc: 'A screenless band that tracks your training, sleep and recovery without distractions.',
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
      desc: 'Explore the training, sleep, recovery, and routine signals we are building so you can see what works for your body.',
      icon: <Layers size={24} color="var(--accent-red)" />,
      badge: 'BUILDING',
      cta: 'Explore Signals'
    },
    {
      id: 'indices',
      tag: 'ADAPTATION // BUILDING',
      title: 'Core Insights',
      desc: 'How Yuguyu connects training, sleep, and recovery signals to adapt your plan during inconsistent times.',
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
    { category: 'No Screen (Coming)', spec: 'Built with zero screen and zero notifications so nothing pulls your focus away from training or rest' },
    { category: 'Training Tracking (Building)', spec: 'Designed to track workouts, effort, and daily movement across strength and conditioning routines' },
    { category: 'Sleep Tracking (Coming)', spec: 'Tracks sleep duration and consistency silently overnight without glowing light or alarms' },
    { category: 'Recovery Signals (Building)', spec: 'Captures daily recovery trends so your AI coach knows when to adapt your plan' },
    { category: 'All Day Comfort (Coming)', spec: 'Lightweight, minimal band built to stay comfortable through workouts, workdays, and sleep' },
    { category: 'Coach Sync (Building)', spec: 'Streams training, sleep, and recovery context directly into the Yuguyu AI coach' }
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
              Built for <span className="text-gradient">Zero Distractions.</span>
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
              Built for <span className="text-gradient">Inconsistent Times.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginTop: '1rem', lineHeight: 1.7 }}>
              Talk to the coach about your day, your goals, your energy, and whatever life throws your way. Instead of forcing you into a rigid program that breaks when things get busy, we are building an AI coach that adapts with you and keeps you on track.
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
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>Experiment With Routines</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Test different training splits, workout times, and recovery habits to discover what genuinely works for your own body.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-card" style={{ padding: '2rem', height: '100%' }}>
              <Sliders size={24} color="var(--accent-red)" style={{ marginBottom: '1rem' }} />
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>Adapt When Plans Break</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Share what's happening in your day, from travel and late nights to shifting goals, and the coach adapts your routine immediately so you do not lose progress.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="glass-card" style={{ padding: '2rem', height: '100%' }}>
              <Shield size={24} color="var(--accent-red)" style={{ marginBottom: '1rem' }} />
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>Stay Your Healthiest</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Built around consistency over perfection, keeping your fitness moving forward even when your schedule is not consistent.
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
      description="A screenless band that tracks your training, sleep and recovery without distractions."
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
      description="Experiment with your routines to find what works for your body. When life breaks your plan, the coach adapts it so you don't lose progress."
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
      description="Explore the signals we are building into Yuguyu so you can experiment with your routines and adapt when life breaks your plan."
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
              These training, sleep, recovery, and lifestyle signals feed into our adaptive models so your AI coach can adjust when life gets inconsistent.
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
      description="Connecting training, sleep, and recovery signals so your AI coach helps you experiment and adapt when life breaks your plan."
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
      description="Being designed and built for the fitness community. Details are staying quiet for now, alongside the screenless band and adaptive AI coach we are building."
      isMobile={isMobile}
      bgImage="/images/athlete_gym_strength.jpg"
    />
    <DualEcosystemSection isMobile={isMobile} onCtaClick={onCtaClick} />
    <ClosingSection isMobile={isMobile} onCtaClick={onCtaClick} />
  </div>
);

// Hash Router Helper
const getPageFromHash = () => {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase().trim();
  if (['band', 'wearable-band', 'hardware'].includes(hash)) return 'band';
  if (['coach', 'intelligence', 'ai-coach'].includes(hash)) return 'coach';
  if (['telemetry', 'telemetry-matrix', 'tracked-signals', 'metrics'].includes(hash)) return 'telemetry';
  if (['indices', 'calculated-indices', 'core-insights'].includes(hash)) return 'indices';
  if (['ecosystem', 'games', 'yuguyu-games', 'roadmap', 'hardware-roadmap', 'dual-ecosystem'].includes(hash)) return 'ecosystem';
  return 'home';
};

// =====================================================================
// ROOT APPLICATION
// =====================================================================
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
