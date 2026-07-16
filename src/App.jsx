import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu, X, ArrowRight, ArrowUpRight, Download, Send, Check, MapPin,
  Package, TrendingUp, Clock, Factory, Leaf, ShieldCheck, ChevronDown,
  ChevronLeft, ChevronRight, Truck, FileText, Scissors, Layers, Award,
  Globe2, Zap, RotateCcw, CircleDot
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

/* ============================================================
   GLOBAL TOKENS
   ============================================================ */
const COLORS = {
  charcoal: "#121212",
  ink: "#1A1C1F",
  panel: "#1F2226",
  hairline: "#33363B",
  bone: "#F3F1EC",
  boneDim: "#B8B5AE",
  brass: "#C9A24B",
  brassDim: "#8E703A",
  steel: "#5E82AD",
  thread: "#B23A3A",
};

const SWATCHES = [
  { name: "Charcoal", hex: "#1B1D1F" },
  { name: "Bone White", hex: "#F0EDE6" },
  { name: "Brass Gold", hex: "#C9A24B" },
  { name: "Steel Blue", hex: "#4C6E96" },
  { name: "Thread Red", hex: "#9C3B3B" },
  { name: "Olive Drab", hex: "#5C6142" },
  { name: "Sandstone", hex: "#C8B692" },
  { name: "Ink Navy", hex: "#232C3D" },
  { name: "Slate Grey", hex: "#6B6F73" },
  { name: "Forest", hex: "#3C4A3B" },
];

const FABRICS = [
  { id: "organic-cotton", name: "100% Organic Cotton", weight: "280 GSM", desc: "Breathable, soft-hand ringspun cotton with a matte, low-sheen surface." },
  { id: "heavyweight-fleece", name: "Heavyweight Fleece", weight: "420 GSM", desc: "Dense brushed-back fleece interior for structured warmth and drape." },
  { id: "french-terry", name: "French Terry", weight: "320 GSM", desc: "Looped-back terry construction, lightweight with a subtle ribbed face." },
];

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "customizer", label: "Customizer" },
  { id: "dashboard", label: "Client Portal" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const fontStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
  .font-display { font-family: 'Space Grotesk', sans-serif; }
  .font-body { font-family: 'Inter', sans-serif; }
  .font-mono { font-family: 'JetBrains Mono', monospace; }
  * { scrollbar-width: thin; scrollbar-color: ${COLORS.hairline} ${COLORS.charcoal}; }
  ::-webkit-scrollbar { width: 8px; height: 8px; }
  ::-webkit-scrollbar-track { background: ${COLORS.charcoal}; }
  ::-webkit-scrollbar-thumb { background: ${COLORS.hairline}; border-radius: 4px; }
  .stitch-line {
    stroke: ${COLORS.brassDim};
    stroke-width: 1.5;
    stroke-dasharray: 6 6;
    fill: none;
  }
  @keyframes pulseDot {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.8); opacity: 0.35; }
  }
  .pulse-dot::after {
    content: '';
    position: absolute;
    inset: -6px;
    border-radius: 999px;
    background: ${COLORS.brass};
    opacity: 0.5;
    animation: pulseDot 2.2s ease-in-out infinite;
  }
  input:focus, select:focus, textarea:focus, button:focus-visible {
    outline: 2px solid ${COLORS.brass};
    outline-offset: 2px;
  }
`;

/* ============================================================
   SMALL UTILITIES
   ============================================================ */
function useCountUp(target, duration = 1600) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start = null;
    let raf;
    const step = (ts) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.3, ease: "easeIn" } },
};

function SectionLabel({ index, children }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="font-mono text-xs tracking-widest" style={{ color: COLORS.brass }}>
        SSS-{index}
      </span>
      <span className="h-px flex-1 max-w-[40px]" style={{ background: COLORS.hairline }} />
      <span className="font-mono text-xs tracking-widest uppercase" style={{ color: COLORS.boneDim }}>
        {children}
      </span>
    </div>
  );
}

/* ============================================================
   NAVIGATION
   ============================================================ */
function NavBar({ page, setPage }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 font-body"
        style={{
          background: scrolled ? "rgba(18,18,18,0.92)" : "rgba(18,18,18,0.55)",
          backdropFilter: "blur(10px)",
          borderBottom: `1px solid ${scrolled ? COLORS.hairline : "transparent"}`,
          transition: "background 0.3s ease, border-color 0.3s ease",
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16 sm:h-20">
          <button
            onClick={() => setPage("home")}
            className="flex items-center gap-2 group"
          >
            <div
              className="w-9 h-9 rounded-sm flex items-center justify-center font-display font-bold text-sm"
              style={{ border: `1px solid ${COLORS.brass}`, color: COLORS.brass }}
            >
              SSS
            </div>
            <span className="font-display text-sm sm:text-base tracking-[0.2em] uppercase" style={{ color: COLORS.bone }}>
              Industry
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setPage(item.id)}
                className="relative px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors"
                style={{ color: page === item.id ? COLORS.bone : COLORS.boneDim }}
              >
                {item.label}
                {page === item.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-4 right-4 -bottom-0.5 h-px"
                    style={{ background: COLORS.brass }}
                  />
                )}
              </button>
            ))}
            <button
              onClick={() => setPage("contact")}
              className="ml-3 px-5 py-2.5 font-mono text-xs tracking-wider uppercase transition-transform hover:scale-[1.03]"
              style={{ background: COLORS.brass, color: COLORS.charcoal }}
            >
              Get a Quote
            </button>
          </nav>

          <button className="md:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu size={24} color={COLORS.bone} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] md:hidden"
            style={{ background: "rgba(10,10,10,0.6)" }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 bottom-0 w-[78%] max-w-xs p-6 flex flex-col"
              style={{ background: COLORS.ink, borderLeft: `1px solid ${COLORS.hairline}` }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-end mb-10">
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                  <X size={24} color={COLORS.bone} />
                </button>
              </div>
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => { setPage(item.id); setMobileOpen(false); }}
                    className="text-left py-4 font-display text-xl tracking-wide border-b"
                    style={{ color: page === item.id ? COLORS.brass : COLORS.bone, borderColor: COLORS.hairline }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="mt-auto pt-8 font-mono text-xs" style={{ color: COLORS.boneDim }}>
                Sialkot, Punjab, Pakistan<br />sssindustry07@gmail.com
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ============================================================
   HOME PAGE
   ============================================================ */
function ThreadHero() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-40" preserveAspectRatio="none" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="fadeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={COLORS.brass} stopOpacity="0.5" />
          <stop offset="100%" stopColor={COLORS.brass} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[80, 180, 280, 380, 480, 580, 680].map((x, i) => (
        <motion.path
          key={x}
          d={`M${x},0 C ${x - 60},150 ${x + 60},300 ${x - 40},600`}
          stroke="url(#fadeGrad)"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.2, delay: i * 0.15, ease: "easeOut" }}
        />
      ))}
    </svg>
  );
}

function HomePage({ setPage }) {
  const metrics = [
    { value: 1200000, suffix: "+", label: "Units Exported" },
    { value: 34, suffix: "", label: "Countries Served" },
    { value: 18, suffix: " yrs", label: "Manufacturing Experience" },
    { value: 99, suffix: "%", label: "On-Time Shipment Rate" },
  ];

  const capabilities = [
    { icon: Scissors, title: "Cut & Sew", desc: "Full in-house cutting, stitching and finishing lines for knit and woven garments." },
    { icon: Layers, title: "Fabric Sourcing", desc: "Direct mill relationships for organic cotton, fleece and technical blends." },
    { icon: ShieldCheck, title: "Quality Assurance", desc: "AQL-based inline and final inspection at every production stage." },
    { icon: Package, title: "Private Label", desc: "Custom branding, woven labels, hang tags and retail-ready packaging." },
    { icon: Truck, title: "Logistics", desc: "FOB, CIF and DDP shipping terms with consolidated freight options." },
    { icon: Zap, title: "Rapid Sampling", desc: "Proto-to-production sample turnaround in as little as 7 business days." },
  ];

  const exportNodes = [
    { name: "USA", top: "32%", left: "22%" },
    { name: "UK", top: "22%", left: "46%" },
    { name: "Germany", top: "20%", left: "51%" },
    { name: "UAE", top: "48%", left: "60%" },
    { name: "Australia", top: "78%", left: "84%" },
    { name: "Canada", top: "18%", left: "18%" },
  ];

  return (
    <div className="font-body">
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden" style={{ background: COLORS.charcoal }}>
        <ThreadHero />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-16 w-full">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 mb-6">
              <CircleDot size={14} color={COLORS.brass} />
              <span className="font-mono text-xs tracking-[0.25em] uppercase" style={{ color: COLORS.brass }}>
                Sialkot, Pakistan &mdash; Est. Garment Export House
              </span>
            </div>
            <h1 className="font-display font-semibold text-4xl sm:text-6xl lg:text-7xl leading-[1.05] max-w-4xl" style={{ color: COLORS.bone }}>
              Precision-stitched apparel, exported to the world's leading brands.
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg" style={{ color: COLORS.boneDim }}>
              SSS Industry is a full-service garments manufacturer delivering premium hoodies,
              fleece and knitwear for international wholesale and private-label buyers.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => setPage("customizer")}
                className="px-7 py-3.5 font-mono text-xs tracking-wider uppercase flex items-center gap-2 transition-transform hover:scale-[1.03]"
                style={{ background: COLORS.brass, color: COLORS.charcoal }}
              >
                Design a Custom Hoodie <ArrowRight size={15} />
              </button>
              <button
                onClick={() => setPage("about")}
                className="px-7 py-3.5 font-mono text-xs tracking-wider uppercase border transition-colors hover:bg-white/5"
                style={{ borderColor: COLORS.hairline, color: COLORS.bone }}
              >
                Our Facility
              </button>
            </div>
          </motion.div>

          {/* metrics */}
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {metrics.map((m, i) => {
              const v = useCountUp(m.value, 1800 + i * 200);
              return (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="border-t pt-4"
                  style={{ borderColor: COLORS.hairline }}
                >
                  <div className="font-display text-2xl sm:text-3xl font-semibold" style={{ color: COLORS.bone }}>
                    {v.toLocaleString()}{m.suffix}
                  </div>
                  <div className="font-mono text-[11px] tracking-wide mt-1 uppercase" style={{ color: COLORS.boneDim }}>
                    {m.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="py-24 sm:py-32 px-5 sm:px-8" style={{ background: COLORS.ink }}>
        <div className="max-w-7xl mx-auto">
          <SectionLabel index="02">Capabilities</SectionLabel>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold max-w-2xl mb-14" style={{ color: COLORS.bone }}>
            Everything a global buyer needs, under one roof.
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: COLORS.hairline }}>
            {capabilities.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.06 }}
                className="p-8 group transition-colors hover:bg-black/20"
                style={{ background: COLORS.ink }}
              >
                <c.icon size={22} color={COLORS.brass} />
                <h3 className="font-display text-lg mt-5 mb-2" style={{ color: COLORS.bone }}>{c.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: COLORS.boneDim }}>{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPORT MAP */}
      <section className="py-24 sm:py-32 px-5 sm:px-8" style={{ background: COLORS.charcoal }}>
        <div className="max-w-7xl mx-auto">
          <SectionLabel index="03">Global Reach</SectionLabel>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold max-w-2xl mb-14" style={{ color: COLORS.bone }}>
            Shipping from Sialkot to 34 countries.
          </h2>
          <div className="relative rounded-sm p-6 sm:p-10 h-[380px] sm:h-[440px]" style={{ background: COLORS.ink, border: `1px solid ${COLORS.hairline}` }}>
            <div
              className="absolute inset-0 opacity-[0.15]"
              style={{
                backgroundImage: `linear-gradient(${COLORS.hairline} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.hairline} 1px, transparent 1px)`,
                backgroundSize: "36px 36px",
              }}
            />
            {/* HQ node */}
            <div className="absolute" style={{ top: "58%", left: "68%" }}>
              <div className="relative w-3 h-3 rounded-full pulse-dot" style={{ background: COLORS.brass }} />
              <span className="absolute left-4 -top-1 font-mono text-xs whitespace-nowrap" style={{ color: COLORS.brass }}>Sialkot HQ</span>
            </div>
            {exportNodes.map((n, i) => (
              <div key={n.name}>
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <motion.line
                    x1="68%" y1="58%" x2={n.left} y2={n.top}
                    stroke={COLORS.hairline} strokeWidth="1"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.1 }}
                  />
                </svg>
                <div className="absolute" style={{ top: n.top, left: n.left }}>
                  <div className="w-2 h-2 rounded-full" style={{ background: COLORS.steel }} />
                  <span className="absolute left-3 -top-1 font-mono text-[11px] whitespace-nowrap" style={{ color: COLORS.boneDim }}>{n.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================
   HOODIE SVG
   ============================================================ */
function HoodieSVG({ view, colors, style, activeZone, setActiveZone }) {
  const dropShoulder = style.fit === "drop";
  const zoneStroke = (zone) =>
    activeZone === zone
      ? { stroke: COLORS.brass, strokeWidth: 2.5 }
      : { stroke: "rgba(0,0,0,0.22)", strokeWidth: 1 };

  const bodyPath =
    "M130,135 C 106,162 92,214 89,272 C 86,332 90,392 99,436 C 103,456 109,469 118,479 " +
    "L 130,479 C 176,491 224,491 270,479 L 282,479 C 291,469 297,456 301,436 " +
    "C 310,392 314,332 311,272 C 308,214 294,162 270,135 " +
    "C 246,153 154,153 130,135 Z";

  const sleeveOffset = dropShoulder ? 14 : 0;

  const leftSleeve =
    `M${128 - sleeveOffset},140 C ${100 - sleeveOffset},150 ${72 - sleeveOffset},166 ${58 - sleeveOffset},192 ` +
    `C ${40 - sleeveOffset},228 ${34 - sleeveOffset},274 ${39 - sleeveOffset},317 ` +
    `C 43,357 54,392 72,417 C 86,434 101,442 119,439 ` +
    `C 131,420 133,394 130,368 C 127,318 121,258 119,209 C 118,180 121,158 128,140 Z`;

  const rightSleeve =
    `M${272 + sleeveOffset},140 C ${300 + sleeveOffset},150 ${328 + sleeveOffset},166 ${342 + sleeveOffset},192 ` +
    `C ${360 + sleeveOffset},228 ${366 + sleeveOffset},274 ${361 + sleeveOffset},317 ` +
    `C 357,357 346,392 328,417 C 314,434 299,442 281,439 ` +
    `C 269,420 267,394 270,368 C 273,318 279,258 281,209 C 282,180 279,158 272,140 Z`;

  const hoodOuterFront =
    "M150,58 C 166,18 234,18 250,58 C 270,90 276,128 266,150 " +
    "C 250,131 229,119 200,119 C 171,119 150,131 134,150 C 124,128 130,90 150,58 Z";
  const hoodInnerFront =
    "M175,93 C 185,83 215,83 225,93 C 228,109 222,124 200,131 C 178,124 172,109 175,93 Z";

  const hoodOuterBack =
    "M140,42 C 156,8 244,8 260,42 C 276,78 279,114 268,136 " +
    "C 250,120 225,112 200,112 C 175,112 150,120 132,136 C 121,114 124,78 140,42 Z";
  const hoodInnerBack =
    "M168,55 C 180,44 220,44 232,55 C 234,72 226,86 200,92 C 174,86 166,72 168,55 Z";

  const waistband = { x: 125, y: 471, width: 150, height: 28, rx: 7 };
  const leftCuff = { x: 84, y: 414, width: 56, height: 27, rx: 13, rotate: -14, cx: 112, cy: 427 };
  const rightCuff = { x: 260, y: 414, width: 56, height: 27, rx: 13, rotate: 14, cx: 288, cy: 427 };

  const pocket =
    "M150,332 C 172,320 228,320 250,332 L 259,411 C 230,429 170,429 141,411 Z";
  const pocketSeamLeft = "M151,333 C 146,352 143,372 143,392";
  const pocketSeamRight = "M249,333 C 254,352 257,372 257,392";

  return (
    <svg viewBox="0 0 400 560" className="w-full h-full select-none">
      <defs>
        <linearGradient id="sheenGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="40%" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.24" />
        </linearGradient>
        <radialGradient id="fabricHighlight" cx="35%" cy="18%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <pattern id="ribTexture" width="4.5" height="10" patternUnits="userSpaceOnUse">
          <rect width="4.5" height="10" fill="transparent" />
          <line x1="1.1" y1="0" x2="1.1" y2="10" stroke="rgba(0,0,0,0.22)" strokeWidth="1" />
          <line x1="3.3" y1="0" x2="3.3" y2="10" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        </pattern>
        <filter id="garmentShadow" x="-30%" y="-20%" width="160%" height="150%">
          <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#000000" floodOpacity="0.4" />
        </filter>
        <clipPath id="garmentClip">
          <path d={bodyPath} />
          <path d={leftSleeve} />
          <path d={rightSleeve} />
          <path d={view === "front" ? hoodOuterFront : hoodOuterBack} />
          <rect {...waistband} />
        </clipPath>
      </defs>

      <g filter="url(#garmentShadow)">

      {/* BACK VIEW */}
      {view === "back" && (
        <>
          <path d={leftSleeve} fill={colors.sleeves} {...zoneStroke("sleeves")} onClick={() => setActiveZone("sleeves")} style={{ cursor: "pointer" }} />
          <path d={rightSleeve} fill={colors.sleeves} {...zoneStroke("sleeves")} onClick={() => setActiveZone("sleeves")} style={{ cursor: "pointer" }} />
          <path d={bodyPath} fill={colors.body} {...zoneStroke("body")} onClick={() => setActiveZone("body")} style={{ cursor: "pointer" }} />
          <path d={hoodOuterBack} fill={colors.hoodOuter} {...zoneStroke("hoodOuter")} onClick={() => setActiveZone("hoodOuter")} style={{ cursor: "pointer" }} />
          <path d={hoodInnerBack} fill={colors.hoodInner} opacity="0.95" {...zoneStroke("hoodInner")} onClick={() => setActiveZone("hoodInner")} style={{ cursor: "pointer" }} />
          <g onClick={() => setActiveZone("trims")} style={{ cursor: "pointer" }}>
            <rect {...leftCuff} transform={`rotate(${leftCuff.rotate} ${leftCuff.cx} ${leftCuff.cy})`} fill={colors.trims} {...zoneStroke("trims")} />
            <rect {...rightCuff} transform={`rotate(${rightCuff.rotate} ${rightCuff.cx} ${rightCuff.cy})`} fill={colors.trims} {...zoneStroke("trims")} />
            <rect {...waistband} fill={colors.trims} {...zoneStroke("trims")} />
          </g>
          <g style={{ pointerEvents: "none" }}>
            <rect {...leftCuff} transform={`rotate(${leftCuff.rotate} ${leftCuff.cx} ${leftCuff.cy})`} fill="url(#ribTexture)" />
            <rect {...rightCuff} transform={`rotate(${rightCuff.rotate} ${rightCuff.cx} ${rightCuff.cy})`} fill="url(#ribTexture)" />
            <rect {...waistband} fill="url(#ribTexture)" />
          </g>
        </>
      )}

      {/* FRONT VIEW */}
      {view === "front" && (
        <>
          <path d={leftSleeve} fill={colors.sleeves} {...zoneStroke("sleeves")} onClick={() => setActiveZone("sleeves")} style={{ cursor: "pointer" }} />
          <path d={rightSleeve} fill={colors.sleeves} {...zoneStroke("sleeves")} onClick={() => setActiveZone("sleeves")} style={{ cursor: "pointer" }} />
          <path d={bodyPath} fill={colors.body} {...zoneStroke("body")} onClick={() => setActiveZone("body")} style={{ cursor: "pointer" }} />

          {style.pocket === "kangaroo" && (
            <g style={{ pointerEvents: "none" }}>
              <path d={pocket} fill="rgba(0,0,0,0.08)" stroke="rgba(0,0,0,0.28)" strokeWidth="1.2" />
              <path d={pocket} fill="none" stroke="rgba(0,0,0,0.16)" strokeWidth="1" strokeDasharray="1 3" transform="translate(0,3) scale(0.985)" transformOrigin="200px 370px" />
              <path d={pocketSeamLeft} fill="none" stroke="rgba(0,0,0,0.22)" strokeWidth="1" />
              <path d={pocketSeamRight} fill="none" stroke="rgba(0,0,0,0.22)" strokeWidth="1" />
            </g>
          )}

          <path d={hoodOuterFront} fill={colors.hoodOuter} {...zoneStroke("hoodOuter")} onClick={() => setActiveZone("hoodOuter")} style={{ cursor: "pointer" }} />
          <path d={hoodInnerFront} fill={colors.hoodInner} {...zoneStroke("hoodInner")} onClick={() => setActiveZone("hoodInner")} style={{ cursor: "pointer" }} />

          {style.closure === "zip" ? (
            <line x1="200" y1="72" x2="200" y2="470" stroke="rgba(0,0,0,0.32)" strokeWidth="2.5" style={{ pointerEvents: "none" }} />
          ) : (
            <path d="M182,100 C 190,112 210,112 218,100" fill="none" stroke="rgba(0,0,0,0.22)" strokeWidth="2" style={{ pointerEvents: "none" }} />
          )}

          <g onClick={() => setActiveZone("drawstrings")} style={{ cursor: "pointer" }}>
            <path d="M188,128 C 182,168 178,210 183,254" fill="none" stroke={colors.drawstrings} strokeWidth="4" strokeLinecap="round" />
            <path d="M212,128 C 218,168 222,210 217,254" fill="none" stroke={colors.drawstrings} strokeWidth="4" strokeLinecap="round" />
            <rect x="176" y="251" width="11" height="13" rx="2.5" fill={colors.drawstrings} />
            <rect x="213" y="251" width="11" height="13" rx="2.5" fill={colors.drawstrings} />
          </g>

          <g onClick={() => setActiveZone("trims")} style={{ cursor: "pointer" }}>
            <rect {...leftCuff} transform={`rotate(${leftCuff.rotate} ${leftCuff.cx} ${leftCuff.cy})`} fill={colors.trims} {...zoneStroke("trims")} />
            <rect {...rightCuff} transform={`rotate(${rightCuff.rotate} ${rightCuff.cx} ${rightCuff.cy})`} fill={colors.trims} {...zoneStroke("trims")} />
            <rect {...waistband} fill={colors.trims} {...zoneStroke("trims")} />
          </g>
          <g style={{ pointerEvents: "none" }}>
            <rect {...leftCuff} transform={`rotate(${leftCuff.rotate} ${leftCuff.cx} ${leftCuff.cy})`} fill="url(#ribTexture)" />
            <rect {...rightCuff} transform={`rotate(${rightCuff.rotate} ${rightCuff.cx} ${rightCuff.cy})`} fill="url(#ribTexture)" />
            <rect {...waistband} fill="url(#ribTexture)" />
          </g>
        </>
      )}

      {/* fabric sheen / studio-light overlay, sits above all fills for a soft premium finish */}
      <g clipPath="url(#garmentClip)" style={{ pointerEvents: "none" }}>
        <rect x="0" y="0" width="400" height="560" fill="url(#sheenGrad)" />
        <rect x="0" y="0" width="400" height="560" fill="url(#fabricHighlight)" />
      </g>
      </g>
    </svg>
  );
}

/* ============================================================
   CUSTOMIZER PAGE
   ============================================================ */
function isLightColor(hex) {
  const c = hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62;
}

const ZONE_LABELS = {
  body: "Body / Torso",
  sleeves: "Sleeves",
  hoodOuter: "Hood (Outer)",
  hoodInner: "Hood (Inner)",
  trims: "Cuffs & Waistband",
  drawstrings: "Drawstrings",
};

function CustomizerPage({ config, setConfig, setPage, setPrefill }) {
  const [view, setView] = useState("front");
  const [activeZone, setActiveZone] = useState("body");

  const setColor = (hex) => {
    setConfig((c) => ({ ...c, colors: { ...c.colors, [activeZone]: hex } }));
  };

  const updateStyle = (key, value) => {
    setConfig((c) => ({ ...c, style: { ...c.style, [key]: value } }));
  };

  const exportConfig = () => {
    const payload = {
      product: "Custom Hoodie",
      generatedBy: "SSS Industry Customizer",
      timestamp: new Date().toISOString(),
      colors: config.colors,
      style: config.style,
      fabric: FABRICS.find((f) => f.id === config.fabric),
    };
    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "sss-hoodie-configuration.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error("Export failed", e);
    }
  };

  const requestQuote = () => {
    setPrefill({
      subject: "Bulk Quote — Custom Hoodie Configuration",
      details:
        `Fabric: ${FABRICS.find((f) => f.id === config.fabric)?.name}\n` +
        `Closure: ${config.style.closure === "zip" ? "Full-Zip" : "Pullover"}\n` +
        `Pocket: ${config.style.pocket === "kangaroo" ? "Kangaroo Pocket" : "No Pocket"}\n` +
        `Fit: ${config.style.fit === "drop" ? "Drop-Shoulder" : "Standard"}\n` +
        `Body Color: ${config.colors.body}   Sleeve Color: ${config.colors.sleeves}\n` +
        `Hood Outer: ${config.colors.hoodOuter}   Hood Inner: ${config.colors.hoodInner}\n` +
        `Trims: ${config.colors.trims}   Drawstrings: ${config.colors.drawstrings}`,
    });
    setPage("contact");
  };

  const fabric = FABRICS.find((f) => f.id === config.fabric);

  return (
    <div className="font-body min-h-screen pt-24 sm:pt-28 pb-20 px-5 sm:px-8" style={{ background: COLORS.charcoal }}>
      <div className="max-w-7xl mx-auto">
        <SectionLabel index="04">Hoodie Customizer</SectionLabel>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold mb-10" style={{ color: COLORS.bone }}>
          Configure your custom hoodie
        </h1>

        <div className="grid lg:grid-cols-[1.1fr,1fr] gap-10">
          {/* VISUAL */}
          <div>
            <div
              className="relative rounded-sm p-6 sm:p-10 flex items-center justify-center h-[420px] sm:h-[520px] overflow-hidden"
              style={{
                background: "radial-gradient(ellipse 70% 60% at 50% 38%, #33363B 0%, #1D2023 55%, #17191C 100%)",
                border: `1px solid ${COLORS.hairline}`,
              }}
            >
              <div
                className="absolute left-1/2 bottom-10 -translate-x-1/2 w-[52%] h-8 rounded-full"
                style={{ background: "radial-gradient(ellipse, rgba(0,0,0,0.45), rgba(0,0,0,0))" }}
              />
              <div className="absolute top-4 left-4 flex gap-2">
                {["front", "back"].map((v) => (
                  <button
                    key={v}
                    onClick={() => setView(v)}
                    className="px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors"
                    style={{
                      background: view === v ? COLORS.brass : "transparent",
                      color: view === v ? COLORS.charcoal : COLORS.boneDim,
                      border: `1px solid ${view === v ? COLORS.brass : COLORS.hairline}`,
                    }}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <div className="absolute top-4 right-4">
                <span className="font-mono text-[11px]" style={{ color: COLORS.boneDim }}>
                  Editing: <span style={{ color: COLORS.brass }}>{ZONE_LABELS[activeZone]}</span>
                </span>
              </div>
              <motion.div
                key={view}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="w-[80%] h-[85%]"
              >
                <HoodieSVG view={view} colors={config.colors} style={config.style} activeZone={activeZone} setActiveZone={setActiveZone} />
              </motion.div>
            </div>
            <p className="mt-3 font-mono text-[11px]" style={{ color: COLORS.boneDim }}>
              Tap a zone on the hoodie, or choose it below, then pick a color swatch.
            </p>

            {/* zone buttons */}
            <div className="mt-5 flex flex-wrap gap-2">
              {Object.entries(ZONE_LABELS).map(([zone, label]) => (
                <button
                  key={zone}
                  onClick={() => setActiveZone(zone)}
                  className="px-3.5 py-2 font-mono text-[11px] uppercase tracking-wide transition-colors"
                  style={{
                    background: activeZone === zone ? COLORS.brass : COLORS.panel,
                    color: activeZone === zone ? COLORS.charcoal : COLORS.bone,
                    border: `1px solid ${activeZone === zone ? COLORS.brass : COLORS.hairline}`,
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* swatches */}
            <div className="mt-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-mono text-[11px] uppercase tracking-widest" style={{ color: COLORS.boneDim }}>
                  Colorway
                </h3>
                <span className="font-mono text-[11px]" style={{ color: COLORS.brass }}>
                  {SWATCHES.find((s) => s.hex === config.colors[activeZone])?.name || "Custom"}
                </span>
              </div>
              <div className="flex flex-wrap gap-3.5">
                {SWATCHES.map((s) => {
                  const selected = config.colors[activeZone] === s.hex;
                  const light = isLightColor(s.hex);
                  return (
                    <button
                      key={s.hex}
                      onClick={() => setColor(s.hex)}
                      title={s.name}
                      aria-label={s.name}
                      className="relative rounded-full transition-transform duration-200 hover:scale-[1.12] active:scale-95"
                      style={{
                        width: 40,
                        height: 40,
                        padding: selected ? 3 : 0,
                        border: selected ? `1.5px solid ${COLORS.brass}` : "1.5px solid transparent",
                      }}
                    >
                      <span
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: s.hex,
                          boxShadow: selected
                            ? `0 2px 10px rgba(0,0,0,0.45), 0 0 0 4px rgba(201,162,75,0.18)`
                            : `0 1px 4px rgba(0,0,0,0.4)`,
                          border: `1px solid ${light ? "rgba(0,0,0,0.15)" : "rgba(255,255,255,0.08)"}`,
                        }}
                      />
                      {/* glossy highlight */}
                      <span
                        className="absolute rounded-full pointer-events-none"
                        style={{
                          top: selected ? "12%" : "9%",
                          left: selected ? "20%" : "17%",
                          width: "34%",
                          height: "26%",
                          background: "radial-gradient(circle, rgba(255,255,255,0.55), rgba(255,255,255,0) 70%)",
                        }}
                      />
                      {selected && (
                        <motion.span
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: "spring", stiffness: 400, damping: 20 }}
                          className="absolute inset-0 flex items-center justify-center rounded-full pointer-events-none"
                        >
                          <Check size={15} strokeWidth={3} color={light ? COLORS.charcoal : COLORS.bone} />
                        </motion.span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CONTROLS */}
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="font-display text-sm uppercase tracking-widest mb-4" style={{ color: COLORS.boneDim }}>Closure</h3>
              <div className="grid grid-cols-2 gap-2">
                {[{ v: "pullover", l: "Pullover" }, { v: "zip", l: "Full-Zip" }].map((o) => (
                  <button
                    key={o.v}
                    onClick={() => updateStyle("closure", o.v)}
                    className="py-3 font-mono text-xs uppercase tracking-wide transition-colors"
                    style={{
                      background: config.style.closure === o.v ? COLORS.brass : COLORS.panel,
                      color: config.style.closure === o.v ? COLORS.charcoal : COLORS.bone,
                      border: `1px solid ${config.style.closure === o.v ? COLORS.brass : COLORS.hairline}`,
                    }}
                  >
                    {o.l}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-sm uppercase tracking-widest mb-4" style={{ color: COLORS.boneDim }}>Pocket</h3>
              <div className="grid grid-cols-2 gap-2">
                {[{ v: "kangaroo", l: "Kangaroo Pocket" }, { v: "none", l: "No Pocket" }].map((o) => (
                  <button
                    key={o.v}
                    onClick={() => updateStyle("pocket", o.v)}
                    className="py-3 font-mono text-xs uppercase tracking-wide transition-colors"
                    style={{
                      background: config.style.pocket === o.v ? COLORS.brass : COLORS.panel,
                      color: config.style.pocket === o.v ? COLORS.charcoal : COLORS.bone,
                      border: `1px solid ${config.style.pocket === o.v ? COLORS.brass : COLORS.hairline}`,
                    }}
                  >
                    {o.l}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-sm uppercase tracking-widest mb-4" style={{ color: COLORS.boneDim }}>Fit</h3>
              <div className="grid grid-cols-2 gap-2">
                {[{ v: "standard", l: "Standard Fit" }, { v: "drop", l: "Drop-Shoulder" }].map((o) => (
                  <button
                    key={o.v}
                    onClick={() => updateStyle("fit", o.v)}
                    className="py-3 font-mono text-xs uppercase tracking-wide transition-colors"
                    style={{
                      background: config.style.fit === o.v ? COLORS.brass : COLORS.panel,
                      color: config.style.fit === o.v ? COLORS.charcoal : COLORS.bone,
                      border: `1px solid ${config.style.fit === o.v ? COLORS.brass : COLORS.hairline}`,
                    }}
                  >
                    {o.l}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-sm uppercase tracking-widest mb-4" style={{ color: COLORS.boneDim }}>Fabric</h3>
              <select
                value={config.fabric}
                onChange={(e) => setConfig((c) => ({ ...c, fabric: e.target.value }))}
                className="w-full p-3 font-mono text-sm"
                style={{ background: COLORS.panel, color: COLORS.bone, border: `1px solid ${COLORS.hairline}` }}
              >
                {FABRICS.map((f) => (
                  <option key={f.id} value={f.id}>{f.name} — {f.weight}</option>
                ))}
              </select>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: COLORS.boneDim }}>{fabric.desc}</p>
            </div>

            <div className="mt-2 pt-6 flex flex-col gap-3" style={{ borderTop: `1px solid ${COLORS.hairline}` }}>
              <button
                onClick={exportConfig}
                className="w-full py-3.5 font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 border transition-colors hover:bg-white/5"
                style={{ borderColor: COLORS.hairline, color: COLORS.bone }}
              >
                <Download size={15} /> Export Configuration (JSON)
              </button>
              <button
                onClick={requestQuote}
                className="w-full py-3.5 font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-transform hover:scale-[1.02]"
                style={{ background: COLORS.brass, color: COLORS.charcoal }}
              >
                Request Bulk Quote <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   DASHBOARD PAGE
   ============================================================ */
const ORDERS = [
  { id: "SSS-2201", client: "Nordisk Apparel Co.", qty: 4800, status: "In Production", eta: "Aug 14, 2026" },
  { id: "SSS-2198", client: "Marchetti Sportswear", qty: 2200, status: "Quality Check", eta: "Jul 22, 2026" },
  { id: "SSS-2192", client: "Wolfpeak Outfitters", qty: 6000, status: "Shipped", eta: "Jul 10, 2026" },
  { id: "SSS-2185", client: "Bristol Trade Group", qty: 1500, status: "Awaiting Fabric", eta: "Sep 02, 2026" },
];

const monthlyVolume = [
  { month: "Feb", units: 68000 }, { month: "Mar", units: 74500 }, { month: "Apr", units: 81000 },
  { month: "May", units: 77500 }, { month: "Jun", units: 92000 }, { month: "Jul", units: 88000 },
];

const fabricSplit = [
  { name: "Organic Cotton", value: 42 }, { name: "Heavyweight Fleece", value: 33 }, { name: "French Terry", value: 25 },
];
const PIE_COLORS = [COLORS.brass, COLORS.steel, COLORS.boneDim];

function statusColor(status) {
  if (status === "Shipped") return COLORS.steel;
  if (status === "Quality Check") return COLORS.brass;
  if (status === "In Production") return "#8FAF6E";
  return COLORS.thread;
}

function DashboardPage() {
  const kpis = [
    { icon: Package, label: "Active Orders", value: "14" },
    { icon: TrendingUp, label: "Units This Quarter", value: "241,300" },
    { icon: Clock, label: "Avg. Lead Time", value: "38 days" },
    { icon: Truck, label: "Shipments In Transit", value: "6" },
  ];

  return (
    <div className="font-body min-h-screen pt-24 sm:pt-28 pb-20 px-5 sm:px-8" style={{ background: COLORS.charcoal }}>
      <div className="max-w-7xl mx-auto">
        <SectionLabel index="05">Client Portal</SectionLabel>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold mb-2" style={{ color: COLORS.bone }}>
          Production &amp; Shipment Dashboard
        </h1>
        <p className="mb-10 text-sm" style={{ color: COLORS.boneDim }}>
          A live view of your orders, sample workflow &mdash; illustrative preview for wholesale partners.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px mb-10" style={{ background: COLORS.hairline }}>
          {kpis.map((k) => (
            <div key={k.label} className="p-6" style={{ background: COLORS.ink }}>
              <k.icon size={18} color={COLORS.brass} />
              <div className="font-display text-2xl mt-4" style={{ color: COLORS.bone }}>{k.value}</div>
              <div className="font-mono text-[11px] uppercase tracking-wide mt-1" style={{ color: COLORS.boneDim }}>{k.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1.5fr,1fr] gap-6 mb-10">
          <div className="p-6" style={{ background: COLORS.ink, border: `1px solid ${COLORS.hairline}` }}>
            <h3 className="font-display text-sm uppercase tracking-widest mb-4" style={{ color: COLORS.boneDim }}>Export Volume (Units / Month)</h3>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={monthlyVolume}>
                <defs>
                  <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={COLORS.brass} stopOpacity={0.4} />
                    <stop offset="100%" stopColor={COLORS.brass} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={COLORS.hairline} strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" stroke={COLORS.boneDim} fontSize={11} tickLine={false} axisLine={{ stroke: COLORS.hairline }} />
                <YAxis stroke={COLORS.boneDim} fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: COLORS.panel, border: `1px solid ${COLORS.hairline}`, color: COLORS.bone }} />
                <Area type="monotone" dataKey="units" stroke={COLORS.brass} fill="url(#volGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="p-6" style={{ background: COLORS.ink, border: `1px solid ${COLORS.hairline}` }}>
            <h3 className="font-display text-sm uppercase tracking-widest mb-4" style={{ color: COLORS.boneDim }}>Fabric Mix (%)</h3>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={fabricSplit} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={3}>
                  {fabricSplit.map((entry, i) => <Cell key={entry.name} fill={PIE_COLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: COLORS.panel, border: `1px solid ${COLORS.hairline}`, color: COLORS.bone }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-1.5 mt-2">
              {fabricSplit.map((f, i) => (
                <div key={f.name} className="flex items-center gap-2 font-mono text-[11px]" style={{ color: COLORS.boneDim }}>
                  <span className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i] }} /> {f.name} — {f.value}%
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ background: COLORS.ink, border: `1px solid ${COLORS.hairline}` }}>
          <div className="p-6 pb-0">
            <h3 className="font-display text-sm uppercase tracking-widest mb-4" style={{ color: COLORS.boneDim }}>Order &amp; Shipping Manifest</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="font-mono text-[11px] uppercase tracking-wide" style={{ color: COLORS.boneDim }}>
                  <th className="text-left px-6 py-3">Order ID</th>
                  <th className="text-left px-6 py-3">Client</th>
                  <th className="text-left px-6 py-3">Quantity</th>
                  <th className="text-left px-6 py-3">Status</th>
                  <th className="text-left px-6 py-3">ETA</th>
                </tr>
              </thead>
              <tbody>
                {ORDERS.map((o) => (
                  <tr key={o.id} style={{ borderTop: `1px solid ${COLORS.hairline}` }}>
                    <td className="px-6 py-4 font-mono text-xs" style={{ color: COLORS.bone }}>{o.id}</td>
                    <td className="px-6 py-4" style={{ color: COLORS.bone }}>{o.client}</td>
                    <td className="px-6 py-4 font-mono text-xs" style={{ color: COLORS.boneDim }}>{o.qty.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 font-mono text-[10px] uppercase rounded-sm" style={{ background: `${statusColor(o.status)}22`, color: statusColor(o.status) }}>
                        {o.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs" style={{ color: COLORS.boneDim }}>{o.eta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   ABOUT PAGE
   ============================================================ */
const TIMELINE = [
  { year: "2008", icon: Factory, title: "Facility Founded", desc: "SSS Industry established its first cut-and-sew unit in Sialkot, Punjab." },
  { year: "2014", icon: Award, title: "ISO 9001 Certification", desc: "Formalized quality management systems across all production lines." },
  { year: "2018", icon: Leaf, title: "Sustainability Initiative", desc: "Introduced organic cotton sourcing and water-reduction dyeing processes." },
  { year: "2021", icon: ShieldCheck, title: "In-House QA Lab", desc: "Opened a dedicated lab for fabric testing, AQL inspection and wash trials." },
  { year: "2024", icon: Globe2, title: "34-Country Export Network", desc: "Expanded wholesale and private-label partnerships across five continents." },
];

function AboutPage() {
  return (
    <div className="font-body min-h-screen pt-24 sm:pt-28 pb-24 px-5 sm:px-8" style={{ background: COLORS.charcoal }}>
      <div className="max-w-5xl mx-auto">
        <SectionLabel index="06">About SSS Industry</SectionLabel>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold mb-4 max-w-2xl" style={{ color: COLORS.bone }}>
          Built on precision stitching and long-term partnerships.
        </h1>
        <p className="max-w-2xl mb-16 text-sm leading-relaxed" style={{ color: COLORS.boneDim }}>
          For over 18 years, SSS Industry has manufactured premium hoodies, fleece and knitwear
          from our Sialkot facility, combining traditional craftsmanship with modern quality
          systems for international buyers.
        </p>

        <div className="relative pl-8 sm:pl-10">
          <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px" style={{ background: COLORS.hairline }} />
          <div className="flex flex-col gap-14">
            {TIMELINE.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative"
              >
                <div
                  className="absolute -left-8 sm:-left-10 top-1 w-4 h-4 rounded-full flex items-center justify-center"
                  style={{ background: COLORS.charcoal, border: `2px solid ${COLORS.brass}` }}
                >
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: COLORS.brass }} />
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <t.icon size={18} color={COLORS.brass} />
                  <span className="font-mono text-xs" style={{ color: COLORS.brass }}>{t.year}</span>
                </div>
                <h3 className="font-display text-xl mb-2" style={{ color: COLORS.bone }}>{t.title}</h3>
                <p className="text-sm leading-relaxed max-w-xl" style={{ color: COLORS.boneDim }}>{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-px mt-20" style={{ background: COLORS.hairline }}>
          {[
            { label: "Production Capacity", value: "180,000+ units / month" },
            { label: "Workforce", value: "620 skilled staff" },
            { label: "Facility Footprint", value: "92,000 sq. ft." },
          ].map((s) => (
            <div key={s.label} className="p-8" style={{ background: COLORS.ink }}>
              <div className="font-display text-lg mb-1" style={{ color: COLORS.bone }}>{s.value}</div>
              <div className="font-mono text-[11px] uppercase tracking-wide" style={{ color: COLORS.boneDim }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   CONTACT PAGE
   ============================================================ */
function ContactPage({ prefill, setPrefill }) {
  const [form, setForm] = useState({ name: "", email: "", company: "", quantity: "", fabric: "organic-cotton", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefill) {
      setForm((f) => ({ ...f, message: prefill.details }));
    }
  }, [prefill]);

  const estimate = useMemo(() => {
    const qty = parseInt(form.quantity, 10);
    if (!qty || qty <= 0) return null;
    const base = { "organic-cotton": 8.5, "heavyweight-fleece": 11.2, "french-terry": 9.4 }[form.fabric] || 9;
    const discount = qty >= 5000 ? 0.82 : qty >= 1000 ? 0.9 : 1;
    const unit = base * discount;
    return { low: (unit * 0.92 * qty).toFixed(0), high: (unit * 1.08 * qty).toFixed(0), unit: unit.toFixed(2) };
  }, [form.quantity, form.fabric]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setPrefill(null);
  };

  return (
    <div className="font-body min-h-screen pt-24 sm:pt-28 pb-24 px-5 sm:px-8" style={{ background: COLORS.charcoal }}>
      <div className="max-w-6xl mx-auto">
        <SectionLabel index="07">Contact &amp; Quotes</SectionLabel>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold mb-10 max-w-2xl" style={{ color: COLORS.bone }}>
          Request a wholesale quote or reach our export team.
        </h1>

        <div className="grid lg:grid-cols-[1.2fr,1fr] gap-10">
          {/* FORM */}
          <div className="p-6 sm:p-8" style={{ background: COLORS.ink, border: `1px solid ${COLORS.hairline}` }}>
            {prefill && !submitted && (
              <div className="mb-6 p-4 font-mono text-[11px] leading-relaxed whitespace-pre-line" style={{ background: `${COLORS.brass}15`, border: `1px solid ${COLORS.brass}55`, color: COLORS.brass }}>
                Autofilled from your Hoodie Customizer configuration.
              </div>
            )}
            {submitted ? (
              <div className="py-16 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full flex items-center justify-center mb-5" style={{ background: `${COLORS.brass}22` }}>
                  <Check size={26} color={COLORS.brass} />
                </div>
                <h3 className="font-display text-xl mb-2" style={{ color: COLORS.bone }}>Inquiry received</h3>
                <p className="text-sm max-w-sm" style={{ color: COLORS.boneDim }}>
                  Our export team will respond within one business day with a formal quotation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-mono text-[11px] uppercase tracking-wide" style={{ color: COLORS.boneDim }}>Full Name</label>
                    <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full mt-2 p-3 text-sm" style={{ background: COLORS.panel, color: COLORS.bone, border: `1px solid ${COLORS.hairline}` }} />
                  </div>
                  <div>
                    <label className="font-mono text-[11px] uppercase tracking-wide" style={{ color: COLORS.boneDim }}>Company</label>
                    <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full mt-2 p-3 text-sm" style={{ background: COLORS.panel, color: COLORS.bone, border: `1px solid ${COLORS.hairline}` }} />
                  </div>
                </div>
                <div>
                  <label className="font-mono text-[11px] uppercase tracking-wide" style={{ color: COLORS.boneDim }}>Email</label>
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full mt-2 p-3 text-sm" style={{ background: COLORS.panel, color: COLORS.bone, border: `1px solid ${COLORS.hairline}` }} />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-mono text-[11px] uppercase tracking-wide" style={{ color: COLORS.boneDim }}>Estimated Quantity (units)</label>
                    <input type="number" min="1" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                      className="w-full mt-2 p-3 text-sm" style={{ background: COLORS.panel, color: COLORS.bone, border: `1px solid ${COLORS.hairline}` }} />
                  </div>
                  <div>
                    <label className="font-mono text-[11px] uppercase tracking-wide" style={{ color: COLORS.boneDim }}>Fabric</label>
                    <select value={form.fabric} onChange={(e) => setForm({ ...form, fabric: e.target.value })}
                      className="w-full mt-2 p-3 text-sm" style={{ background: COLORS.panel, color: COLORS.bone, border: `1px solid ${COLORS.hairline}` }}>
                      {FABRICS.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="font-mono text-[11px] uppercase tracking-wide" style={{ color: COLORS.boneDim }}>Message / Specification</label>
                  <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full mt-2 p-3 text-sm" style={{ background: COLORS.panel, color: COLORS.bone, border: `1px solid ${COLORS.hairline}` }} />
                </div>

                {estimate && (
                  <div className="p-4 font-mono text-xs" style={{ background: COLORS.panel, border: `1px solid ${COLORS.hairline}`, color: COLORS.boneDim }}>
                    Instant estimate — FOB range: <span style={{ color: COLORS.brass }}>${estimate.low} – ${estimate.high}</span> (~${estimate.unit}/unit). Final pricing confirmed after sampling.
                  </div>
                )}

                <button type="submit" className="mt-2 py-3.5 font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-transform hover:scale-[1.02]"
                  style={{ background: COLORS.brass, color: COLORS.charcoal }}>
                  Submit Inquiry <Send size={14} />
                </button>
              </form>
            )}
          </div>

          {/* SIDE INFO */}
          <div className="flex flex-col gap-6">
            <div className="relative h-52 overflow-hidden" style={{ background: COLORS.ink, border: `1px solid ${COLORS.hairline}` }}>
              <div className="absolute inset-0 opacity-[0.2]" style={{
                backgroundImage: `linear-gradient(${COLORS.hairline} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.hairline} 1px, transparent 1px)`,
                backgroundSize: "28px 28px",
              }} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <MapPin size={26} color={COLORS.brass} />
                <span className="font-mono text-xs mt-2" style={{ color: COLORS.bone }}>Sialkot, Punjab, Pakistan</span>
                <span className="font-mono text-[11px] mt-1" style={{ color: COLORS.boneDim }}>Export Zone Warehouse Complex</span>
              </div>
            </div>

            <div className="p-6" style={{ background: COLORS.ink, border: `1px solid ${COLORS.hairline}` }}>
              <h3 className="font-display text-sm uppercase tracking-widest mb-4" style={{ color: COLORS.boneDim }}>Direct Contact</h3>
              <div className="flex flex-col gap-3 text-sm" style={{ color: COLORS.bone }}>
                <div>sssindustry07@gmail.com</div>
                <div style={{ color: COLORS.boneDim }}>Sialkot, Punjab, Pakistan</div>
                <div style={{ color: COLORS.boneDim }}>Mon–Sat, 9:00–18:00 PKT</div>
              </div>
            </div>

            <div className="p-6" style={{ background: COLORS.ink, border: `1px solid ${COLORS.hairline}` }}>
              <h3 className="font-display text-sm uppercase tracking-widest mb-3" style={{ color: COLORS.boneDim }}>Typical Response Time</h3>
              <p className="text-sm leading-relaxed" style={{ color: COLORS.boneDim }}>
                Formal quotations are issued within 1 business day. Physical samples ship within 7–10 days of specification approval.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer({ setPage }) {
  return (
    <footer className="px-5 sm:px-8 py-12" style={{ background: COLORS.ink, borderTop: `1px solid ${COLORS.hairline}` }}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-6">
        <div>
          <div className="font-display tracking-[0.2em] uppercase text-sm" style={{ color: COLORS.bone }}>SSS Industry</div>
          <div className="font-mono text-[11px] mt-2" style={{ color: COLORS.boneDim }}>Sialkot, Punjab, Pakistan · sssindustry07@gmail.com</div>
        </div>
        <div className="flex gap-6 font-mono text-[11px] uppercase tracking-wide">
          {NAV_ITEMS.map((item) => (
            <button key={item.id} onClick={() => setPage(item.id)} style={{ color: COLORS.boneDim }}>{item.label}</button>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   ROOT APP
   ============================================================ */
export default function App() {
  const [page, setPage] = useState("home");
  const [prefill, setPrefill] = useState(null);
  const [config, setConfig] = useState({
    colors: {
      body: "#1B1D1F",
      sleeves: "#1B1D1F",
      hoodOuter: "#C9A24B",
      hoodInner: "#F0EDE6",
      trims: "#C9A24B",
      drawstrings: "#F0EDE6",
    },
    style: { closure: "pullover", pocket: "kangaroo", fit: "standard" },
    fabric: "heavyweight-fleece",
  });

  const goTo = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  };

  return (
    <div style={{ background: COLORS.charcoal }}>
      <style>{fontStyles}</style>
      <NavBar page={page} setPage={goTo} />
      <AnimatePresence mode="wait">
        <motion.main key={page} variants={pageVariants} initial="initial" animate="animate" exit="exit">
          {page === "home" && <HomePage setPage={goTo} />}
          {page === "customizer" && (
            <CustomizerPage config={config} setConfig={setConfig} setPage={goTo} setPrefill={setPrefill} />
          )}
          {page === "dashboard" && <DashboardPage />}
          {page === "about" && <AboutPage />}
          {page === "contact" && <ContactPage prefill={prefill} setPrefill={setPrefill} />}
        </motion.main>
      </AnimatePresence>
      <Footer setPage={goTo} />
    </div>
  );
}
