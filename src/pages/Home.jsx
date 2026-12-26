import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useDataContext } from '../context/DataContext';
import {
  Plane, Ship, ShieldCheck, Truck, Warehouse, ArrowRight,
  Sparkles, CheckCircle2, Clock, Globe, ArrowUpRight,
  Shield, Layers, Award, ChevronLeft, ChevronRight, Play, Pause,
  Building2
} from 'lucide-react';

const ICON_MAP = {
  Ship,
  Plane,
  Truck,
  Warehouse,
  ShieldCheck,
  Globe,
  Building2,
  Layers,
  Sparkles,
  Shield,
  Award
};

function resolveIcon(icon) {
  if (typeof icon === 'function' || (typeof icon === 'object' && icon !== null && !Array.isArray(icon))) {
    return icon;
  }
  if (typeof icon === 'string' && ICON_MAP[icon]) {
    return ICON_MAP[icon];
  }
  return Ship;
}

const HERO_SLIDES = [
  {
    id: 'ocean',
    video: '/videos/ocean_freight.mp4',
    poster: '/images/ocean_freight.png',
    icon: Ship,
    iconName: 'Ship',
    modeTag: '01 OCEAN',
    tabTitle: 'Ocean Freight',
    tabSubtitle: 'FCL & LCL Shipping',
    pill: 'GLOBAL OCEAN FREIGHT • FCL & LCL',
    headlinePrefix: 'Connecting Continents',
    headlineGradient: 'Across The Open Seas',
    desc: 'Direct vessel contracts and consolidated container freight connecting Chittagong and Mongla seaports to major international trade gateways with maximum reliability.',
    highlight: 'Chittagong & Mongla Seaports • Global Vessel Contracts',
  },
  {
    id: 'air',
    video: '/videos/air_freight.mp4',
    poster: '/images/air_freight.png',
    icon: Plane,
    iconName: 'Plane',
    modeTag: '02 AIR',
    tabTitle: 'Air Freight',
    tabSubtitle: 'Express Cargo & Charters',
    pill: 'PRIORITY AIR CARGO • CHARTERS & GOH',
    headlinePrefix: 'Time-Critical Velocity',
    headlineGradient: 'Above The Clouds',
    desc: 'Daily airline allocations, Garment on Hanger (GOH) handling, and charter solutions out of Dhaka Airport (DAC) delivering directly to tight retail calendar deadlines.',
    highlight: 'Direct Dhaka (DAC) Flights • Guaranteed Capacity & Speed',
  },
  {
    id: 'road',
    video: '/videos/road_freight.mp4',
    poster: '/images/truck_transport.png',
    icon: Truck,
    iconName: 'Truck',
    modeTag: '03 ROAD',
    tabTitle: 'Inland Transport',
    tabSubtitle: 'GPS-Tracked Van Fleet',
    pill: 'FACTORY-TO-PORT • GPS-MONITORED FLEET',
    headlinePrefix: 'Seamless Precision',
    headlineGradient: 'On Every Highway',
    desc: 'Nationwide covered vans, heavy container prime movers, and bonded intermodal transport bridging Bangladesh industrial zones and EPZs directly to port gates.',
    highlight: '64 Districts & EPZs Nationwide • 24/7 Satellite Telematics',
  },
  {
    id: 'port',
    video: '/videos/port_terminal.mp4',
    poster: '/images/warehouse_cfs.png',
    icon: Warehouse,
    iconName: 'Warehouse',
    modeTag: '04 PORT',
    tabTitle: 'Port & Customs',
    tabSubtitle: 'Licensed C&F Authority',
    pill: 'LICENSED CUSTOMS C&F • BANGLADESH',
    headlinePrefix: '24/7 Terminal Handling',
    headlineGradient: '& Fast Clearance',
    desc: 'Direct on-site customs clearance desks stationed inside Dhaka Cargo Village & Chittagong Port Authority for immediate tariff assessment and demurrage-free dispatch.',
    highlight: 'In-House Stationed Desks • Zero-Demurrage Velocity',
  },
];

const SLIDE_DURATION = 7500; // 7.5 seconds per slide
const SECTOR_STAGE_DURATION = 5500; // 5.5 seconds per sector

const HOME_SERVICES_GRID = [
  {
    number: '01',
    title: 'Air Freight',
    desc: 'Fast, secure coordination for time-sensitive, high-value and business-critical shipments out of Dhaka (DAC).',
    image: '/images/air_freight.png',
    alt: 'Air Freight Cargo Aircraft'
  },
  {
    number: '02',
    title: 'Ocean Freight',
    desc: 'Flexible FCL, LCL and buyer consolidation options matched to schedule, equipment and cost via Chittagong & Mongla.',
    image: '/images/ocean_freight.png',
    alt: 'Ocean Container Shipping'
  },
  {
    number: '03',
    title: 'Road Transport',
    desc: 'Factory, port, airport and final-mile covered van movement connected directly to the wider shipment plan.',
    image: '/images/truck_transport.png',
    alt: 'Inland Road Freight Transport'
  },
  {
    number: '04',
    title: 'Warehousing & CFS',
    desc: 'Storage, staging, inventory handling and dispatch backed by verified Container Freight Station infrastructure.',
    image: '/images/warehouse_cfs.png',
    alt: 'Warehousing and CFS Facility'
  },
  {
    number: '05',
    title: 'Customs Clearance',
    desc: 'Document readiness, HS tariff assessment and fast clearance coordination through licensed NBR C&F desks.',
    image: '/images/customs_clearance.png',
    alt: 'Licensed Customs Clearance Desk'
  },
  {
    number: '06',
    title: 'Project Cargo',
    desc: 'Break bulk, out-of-gauge and heavy-lift planning and execution for industrial machinery and capital equipment.',
    image: '/images/service_project_cargo.jpg',
    alt: 'Heavy-Lift Project Cargo'
  },
  {
    number: '07',
    title: 'Multimodal Solutions',
    desc: 'Connect sea, air and land routing through one carefully planned route, built around your timing and budget.',
    image: '/images/service_multimodal.jpg',
    alt: 'Multimodal Sea-Air-Land Freight Hub'
  },
  {
    number: '08',
    title: 'GOH & Apparel Logistics',
    desc: 'Specialist garment-on-hanger handling, from factory pickup and steaming to global retail destination.',
    image: '/images/service_goh_apparel.jpg',
    alt: 'Garment on Hanger Apparel Logistics'
  }
];

const SECTOR_EXPERTISE_ITEMS = [
  {
    num: '01',
    title: 'Apparel & Fashion (RMG)',
    desc: 'Garment on Hanger (GOH) containers, buyer consolidation, and express air charters hitting tight European & North American retail cutoffs.',
    image: '/images/contract_02_factory_coord.jpg',
    alt: 'Garment factory production and RMG export coordination',
    accent: 'sky'
  },
  {
    num: '02',
    title: 'Textiles & Raw Materials',
    desc: 'Inbound yarn, woven fabric rolls, trims, and EPZ bonded materials cleared smoothly for uninterrupted factory schedules.',
    image: '/images/contract_01_raw_materials.jpg',
    alt: 'Stacked woven textile fabric rolls for garment production',
    accent: 'teal'
  },
  {
    num: '03',
    title: 'Pharmaceuticals & Cold Chain',
    desc: 'Temperature-validated air freight and reefer ocean boxes with continuous thermal data loggers for active pharma & medicine exports.',
    image: '/images/sector_pharma.jpg',
    alt: 'Pharmaceutical medicines and healthcare cold chain logistics',
    accent: 'violet'
  },
  {
    num: '04',
    title: 'Heavy Capital Machinery',
    desc: 'Flat-rack, open-top, and specialized heavy-lift port & road handling for factory installations, power generation, and infrastructure.',
    image: '/images/contract_04_export_movement.jpg',
    alt: 'Heavy port gantry crane hoisting industrial freight container',
    accent: 'amber'
  },
  {
    num: '05',
    title: 'FMCG & Consumer Goods',
    desc: 'High-velocity customs release, CFS pallet consolidation, and scheduled warehouse replenishment across distribution networks.',
    image: '/images/contract_03_origin_consolidation.jpg',
    alt: 'High-bay logistics warehouse filled with export consumer goods pallets',
    accent: 'pink'
  },
  {
    num: '06',
    title: 'Retail & Store Fulfillment',
    desc: 'End-to-end deconsolidation, labeling, and retail-ready delivery directly into international boutiques and regional hubs.',
    image: '/images/contract_06_store_delivery.jpg',
    alt: 'Modern fashion retail store interior with apparel on racks',
    accent: 'emerald'
  }
];

export default function Home({ onOpenQuote }) {
  const { companyInfo, heroSlides } = useDataContext();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeSectorIdx, setActiveSectorIdx] = useState(0);
  const [sectorPaused, setSectorPaused] = useState(false);
  const videoRefs = useRef([]);

  // Dynamically resolve slides from context with fallback to default HERO_SLIDES
  const slides = useMemo(() => {
    if (heroSlides && Array.isArray(heroSlides) && heroSlides.length > 0) {
      return heroSlides;
    }
    return HERO_SLIDES;
  }, [heroSlides]);

  const activeIndex = currentSlide >= slides.length ? 0 : currentSlide;
  const activeSlide = slides[activeIndex] || slides[0] || HERO_SLIDES[0];

  // Auto-play timer for slides
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION);

    return () => clearInterval(timer);
  }, [isPlaying, slides.length]);

  // Auto-advance timer for Sector Expertise expanding accordion
  useEffect(() => {
    if (sectorPaused) return;
    const timer = setInterval(() => {
      setActiveSectorIdx((prev) => (prev + 1) % SECTOR_EXPERTISE_ITEMS.length);
    }, SECTOR_STAGE_DURATION);

    return () => clearInterval(timer);
  }, [sectorPaused]);

  // Ensure active video is playing
  useEffect(() => {
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (idx === activeIndex) {
        vid.currentTime = 0;
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [activeIndex]);

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="pc-home">
      {/* 1. HERO VIDEO CAROUSEL SECTION: Cinematic, Multimodal & Highly Lively */}
      <section className="pc-hero pc-hero-video-wrap" aria-label="Hero Video Carousel">
        {/* Layered Background Videos with Smooth Crossfade */}
        <div className="pc-hero-video-bg">
          {slides.map((slide, idx) => {
            const hasVideo = Boolean(slide.video);
            if (hasVideo) {
              return (
                <video
                  key={slide.id || idx}
                  ref={(el) => (videoRefs.current[idx] = el)}
                  src={slide.video}
                  poster={slide.poster || slide.image}
                  autoPlay={idx === 0}
                  muted
                  loop
                  playsInline
                  preload="auto"
                  className={`pc-hero-video-layer ${idx === activeIndex ? 'active' : ''}`}
                />
              );
            }
            return (
              <div
                key={slide.id || idx}
                className={`pc-hero-video-layer ${idx === activeIndex ? 'active' : ''}`}
                style={{
                  backgroundImage: `url(${slide.poster || slide.image || '/images/home_hero_ship.png'})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
            );
          })}
          {/* Deep Dark Overlay for Optimal Contrast */}
          <div className="pc-hero-video-overlay" />
          <div className="pc-hero-radial-glow" />
        </div>

        {/* Hero Content */}
        <div className="container pc-hero-container-clean">
          <div className="pc-hero-center-content" key={activeSlide.id}>
            <h1 className="pc-hero-title">
              {activeSlide.headlinePrefix}<br />
              <span className="pc-text-gradient">{activeSlide.headlineGradient}</span>
            </h1>

            <p className="pc-hero-desc">
              {activeSlide.desc}
            </p>

            <div className="pc-hero-cta-group">
              <button className="pc-btn-primary" onClick={() => onOpenQuote()}>
                Request Freight Quote <ArrowRight size={18} />
              </button>
            </div>

            {/* Quick Metrics Strip */}
            <div className="pc-hero-metrics-strip">
              <div className="pc-metric-card">
                <span className="pc-metric-val">150+</span>
                <span className="pc-metric-label">Global Trade Corridors</span>
              </div>
              <div className="pc-metric-card">
                <span className="pc-metric-val">12h</span>
                <span className="pc-metric-label">Express Airport Clearance</span>
              </div>
              <div className="pc-metric-card">
                <span className="pc-metric-val">100%</span>
                <span className="pc-metric-label">Customs Compliance</span>
              </div>
              <div className="pc-metric-card">
                <span className="pc-metric-val">24/7</span>
                <span className="pc-metric-label">Cargo Monitoring</span>
              </div>
            </div>
          </div>
        </div>

        {/* Multimodal Carousel Navigation Bar & Tabs */}
        <div className="pc-hero-carousel-bar">
          <div className="container pc-hero-tabs-wrap">
            <div className="pc-hero-tabs-grid">
              {slides.map((slide, idx) => {
                const TabIcon = resolveIcon(slide.icon || slide.iconName);
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id || idx}
                    type="button"
                    onClick={() => setCurrentSlide(idx)}
                    className={`pc-hero-tab-btn ${isActive ? 'active' : ''}`}
                    aria-label={`Switch to ${slide.tabTitle}`}
                  >
                    {/* Animated Progress Bar on Active Tab */}
                    {isActive && (
                      <span
                        key={`bar-${activeIndex}-${isPlaying}`}
                        className={`pc-tab-progress-bar ${!isPlaying ? 'paused' : ''}`}
                        style={{ animationDuration: `${SLIDE_DURATION}ms` }}
                      />
                    )}
                    <div className="pc-tab-body">
                      <div className="pc-tab-icon-wrap">
                        <TabIcon size={18} />
                      </div>
                      <div className="pc-tab-text">
                        <span className="pc-tab-mode">{slide.modeTag}</span>
                        <strong className="pc-tab-title">{slide.tabTitle}</strong>
                        <span className="pc-tab-sub">{slide.tabSubtitle}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Play/Pause & Arrow Navigation Controls */}
            <div className="pc-hero-controls">
              <button
                type="button"
                className="pc-ctrl-btn"
                onClick={goToPrev}
                aria-label="Previous mode"
                title="Previous mode"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="pc-ctrl-btn"
                onClick={() => setIsPlaying(!isPlaying)}
                aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              </button>
              <button
                type="button"
                className="pc-ctrl-btn"
                onClick={goToNext}
                aria-label="Next mode"
                title="Next mode"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR SERVICES: Frugal-Style Interactive Hover-Background 4x2 Showcase */}
      <section className="pc-fgl-section" aria-label="Our Services">
        <div className="container">
          <div className="pc-fgl-header">
            <span className="pc-fgl-eyebrow">Our Services</span>
            <h2 className="pc-fgl-title">Reliable Solutions For Businesses Of All Sizes</h2>
          </div>
        </div>

        <div className="pc-fgl-stage">
          {/* Full-Bleed Crossfading Background Images */}
          <div className="pc-fgl-bg-stack" aria-hidden="true">
            {HOME_SERVICES_GRID.map((svc, idx) => (
              <img
                key={svc.number}
                src={svc.image}
                alt=""
                className={`pc-fgl-bg-img ${idx === activeServiceIdx ? 'active' : ''}`}
              />
            ))}
            <div className="pc-fgl-bg-scrim" />
          </div>

          {/* 4x2 Interactive Service Tiles */}
          <div className="pc-fgl-grid">
            {HOME_SERVICES_GRID.map((svc, idx) => {
              const isActive = idx === activeServiceIdx;
              return (
                <div
                  key={svc.number}
                  className={`pc-fgl-tile ${isActive ? 'active' : ''}`}
                  onMouseEnter={() => setActiveServiceIdx(idx)}
                  onFocus={() => setActiveServiceIdx(idx)}
                  onClick={() => setActiveServiceIdx(idx)}
                >
                  <div className="pc-fgl-tile-inner">
                    <div className="pc-fgl-num">{svc.number}</div>
                    <h3 className="pc-fgl-tile-title">
                      <Link to="/services">{svc.title}</Link>
                    </h3>
                    <p className="pc-fgl-tile-desc">{svc.desc}</p>
                    <div className="pc-fgl-tile-btn-wrap">
                      <Link to="/services" className="pc-fgl-tile-btn">
                        <span>Learn More</span>
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. THE PRESTIGE ADVANTAGE: Minimal, Sleek Value Pillars */}
      <section className="pc-section pc-bg-dark">
        <div className="container">
          <div className="pc-section-header text-center">
            <span className="pc-eyebrow pc-eyebrow-cyan">THE PRESTIGE ADVANTAGE</span>
            <h2 className="pc-section-title text-white">Why Leading Shippers Rely On Us</h2>
            <p className="pc-section-subtitle text-slate-300">
              Clear accountability, zero third-party bottlenecks, and meticulous regulatory compliance at every handover.
            </p>
          </div>

          <div className="pc-advantage-grid">
            <div className="pc-advantage-card">
              <div className="pc-icon-box">
                <ShieldCheck size={26} />
              </div>
              <h3 className="pc-adv-title">Direct On-Site Port Desks</h3>
              <p className="pc-adv-text">
                Our in-house personnel are permanently stationed inside Dhaka Airport Air Cargo Village and Chittagong Port Authority, ensuring immediate hands-on release without middlemen.
              </p>
            </div>

            <div className="pc-advantage-card">
              <div className="pc-icon-box">
                <Layers size={26} />
              </div>
              <h3 className="pc-adv-title">Unified Custody &amp; Oversight</h3>
              <p className="pc-adv-text">
                From factory loading and inland transit to export documentation, terminal customs, and overseas handover — coordinated through a single accountable operating team.
              </p>
            </div>

            <div className="pc-advantage-card">
              <div className="pc-icon-box">
                <Clock size={26} />
              </div>
              <h3 className="pc-adv-title">Demurrage-Free Velocity</h3>
              <p className="pc-adv-text">
                Pre-filing customs declarations, proactive bill of lading verification, and round-the-clock clearance coordination to protect you from costly demurrage and detention charges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SPECIALIZED INDUSTRY SECTORS: Interactive Expanding Accordion */}
      <section className="pc-cl-section" aria-label="Sector Expertise">
        <div className="pc-cl-bg" aria-hidden="true">
          <div className="pc-cl-dots" />
          <span className="pc-cl-blob pc-cl-blob-crimson" />
          <span className="pc-cl-blob pc-cl-blob-violet" />
          <span className="pc-cl-blob pc-cl-blob-sky" />
        </div>

        <div className="container pc-cl-container">
          <div className="pc-cl-header">
            <p className="pc-cl-eyebrow">Sector Expertise</p>
            <h2 className="pc-cl-heading">
              Tailored for Your Industry&apos;s Operating Clock
            </h2>
            <p className="pc-cl-lead">
              Every sector carries distinct cargo handling, compliance, and delivery timing demands. Explore how we coordinate specialized logistics across Bangladesh&apos;s core trade verticals.
            </p>
          </div>

          <ol
            className="pc-cl-accordion"
            aria-label="Industry sectors"
            onMouseEnter={() => setSectorPaused(true)}
            onMouseLeave={() => setSectorPaused(false)}
          >
            {SECTOR_EXPERTISE_ITEMS.map((sector, idx) => {
              const isActive = idx === activeSectorIdx;
              return (
                <li
                  key={sector.num}
                  className={`pc-cl-item ${isActive ? 'active' : ''}`}
                >
                  <button
                    type="button"
                    aria-label={`Sector ${sector.num}: ${sector.title}`}
                    aria-current={isActive ? 'step' : undefined}
                    className="pc-cl-card"
                    onClick={() => setActiveSectorIdx(idx)}
                  >
                    <img
                      src={sector.image}
                      alt={sector.alt}
                      className="pc-cl-img"
                    />
                    <span className="pc-cl-dim-overlay" aria-hidden="true" />
                    <span className="pc-cl-grad-overlay" aria-hidden="true" />

                    {/* Sector Number Badge */}
                    <span className={`pc-cl-badge-wrap pc-cl-accent-${sector.accent}`}>
                      {isActive && <span className="pc-cl-badge-ring" aria-hidden="true" />}
                      <span className="pc-cl-badge">{sector.num}</span>
                    </span>

                    {/* Faint Watermark Number on Expanded Panel */}
                    {isActive && (
                      <span className="pc-cl-watermark" aria-hidden="true">
                        {sector.num}
                      </span>
                    )}

                    {/* Collapsed Labels (Vertical on Desktop, Horizontal on Mobile) */}
                    {!isActive && (
                      <>
                        <span className="pc-cl-collapsed-mobile">{sector.title}</span>
                        <span className="pc-cl-collapsed-desktop">{sector.title}</span>
                      </>
                    )}

                    {/* Expanded Frosted Caption Box */}
                    {isActive && (
                      <span className="pc-cl-caption-wrap">
                        <span className="pc-cl-caption-box">
                          <span className={`pc-cl-caption-bar pc-cl-bar-${sector.accent}`} />
                          <span className="pc-cl-caption-title">{sector.title}</span>
                          <span className="pc-cl-caption-desc">{sector.desc}</span>
                        </span>
                      </span>
                    )}

                    {/* Animated Progress Track along Bottom */}
                    {isActive && (
                      <span className="pc-cl-progress-track" aria-hidden="true">
                        <span
                          key={`sec-prog-${activeSectorIdx}-${sectorPaused}`}
                          className={`pc-cl-progress-fill ${sectorPaused ? 'paused' : ''}`}
                          style={{ animationDuration: `${SECTOR_STAGE_DURATION}ms` }}
                        />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="pc-cl-footer-cta">
            <Link to="/services" className="pc-cl-explore-btn">
              <span>View All Solutions</span>
              <ArrowRight size={16} className="pc-cl-explore-arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. MODERN MINIMALIST CTA BANNER */}
      <section className="pc-section pc-cta-section">
        <div className="container">
          <div className="pc-cta-banner">
            <div className="pc-cta-glow" />
            <div className="pc-cta-content">
              <span className="pc-eyebrow pc-eyebrow-cyan">PRESTIGE LOGISTICS HUB</span>
              <h2 className="pc-cta-title">Ready to Move Your Cargo With Certainty?</h2>
              <p className="pc-cta-desc">
                Contact our Dhaka operations team for verified flight/vessel schedules, competitive freight rates, and seamless customs brokerage.
              </p>
              <div className="pc-cta-actions">
                <button className="pc-btn-primary" onClick={() => onOpenQuote()}>
                  Request Instant Quote <ArrowRight size={18} />
                </button>
                <Link to="/contact" className="pc-btn-secondary">
                  Contact Operations Desk
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
