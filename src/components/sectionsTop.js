import { SITE_CONTENT } from "../data/content.js";
import { iconSvg } from "./icons.js";

export function renderLogo(light = false) {
  return `
    <a href="#top" class="brand-logo ${light ? "brand-logo--light" : ""}" aria-label="Staywell Home">
      <span class="brand-logo__mark">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#209F91" fill-opacity="0.22"/>
          <path d="M12 18.6s-5.7-3.4-5.7-7.7a3.3 3.3 0 0 1 5.7-2.2 3.3 3.3 0 0 1 5.7 2.2c0 4.3-5.7 7.7-5.7 7.7Z" fill="#F28C38"/>
          <path d="M7.5 11.4h2.1l1-2 1.7 3.8 1.1-1.8h3.1" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <span class="brand-logo__text">
        <span class="brand-logo__name">Staywell</span>
        <span class="brand-logo__tagline">Living alone, never alone.</span>
      </span>
    </a>
  `;
}

export function renderNavbar() {
  return `
    <header class="navbar" id="navbar">
      <div class="container navbar__inner">
        ${renderLogo(false)}
        <nav aria-label="Primary navigation">
          <ul class="nav-links">
            <li><a href="#problem">Problem</a></li>
            <li><a href="#solution">Features</a></li>
            <li><a href="#how-it-works">How It Works</a></li>
            <li><a href="#showcase">Showcase</a></li>
            <li><a href="#packages">Packages</a></li>
            <li><a href="#dashboard">Dashboard</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <div class="nav-actions">
          <a href="#packages" class="btn btn--primary btn--sm">View Packages</a>
          <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle menu" aria-expanded="false">
            ${iconSvg("menu", "icon", 20)}
          </button>
        </div>
      </div>
      <div class="mobile-drawer" id="mobileDrawer">
        <div class="mobile-drawer__links">
          <a href="#problem">The Problem</a>
          <a href="#solution">Meet Staywell</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#showcase">Product Showcase</a>
          <a href="#packages">Packages & Pricing</a>
          <a href="#why-staywell">Why Staywell</a>
          <a href="#who-its-for">Who It's For</a>
          <a href="#dashboard">Caregiver Preview</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact Us</a>
        </div>
        <a href="#packages" class="btn btn--primary" style="width:100%">Explore Packages</a>
      </div>
    </header>
  `;
}

export function renderHero() {
  const { hero } = SITE_CONTENT;
  const floatIcons = {
    hr: "heartPulse",
    fall: "shieldCheck",
    alert: "bellRing",
    caregiver: "users"
  };

  const floatClass = {
    hr: "hero-float--hr",
    fall: "hero-float--fall",
    alert: "hero-float--alert",
    caregiver: "hero-float--caregiver"
  };

  return `
    <section class="hero" id="top">
      <div class="container hero__grid">
        <div class="hero__content">
          <div class="hero__pill">
            <span class="hero__pill-dot" aria-hidden="true"></span>
            <span>${hero.badge} · Living alone, never alone.</span>
          </div>
          <h1 class="hero__title">
            Your Loved Ones Deserve <span class="hero__title-accent">Safety.</span> Every Moment.
          </h1>
          <p class="hero__subtitle">${hero.subheading}</p>
          <div class="hero__ctas">
            <a href="#solution" class="btn btn--primary">
              <span>${hero.primaryCta}</span>
              ${iconSvg("arrowRight", "icon", 18)}
            </a>
            <a href="#packages" class="btn btn--outline">
              <span>${hero.secondaryCta}</span>
            </a>
          </div>
          <div class="hero__trust-row">
            <span class="hero__trust-item">${iconSvg("shieldCheck", "icon", 17)} Proactive Fall Detection</span>
            <span class="hero__trust-item">${iconSvg("heartPulse", "icon", 17)} Heart-Rate Trends</span>
            <span class="hero__trust-item">${iconSvg("phoneCall", "icon", 17)} Band → App → SMS → Call</span>
          </div>
        </div>

        <div class="hero__visual">
          <div class="hero__image-frame">
            <img
              src="./public/images/hero-band.jpg"
              alt="Staywell smart wearable safety band worn comfortably on an elderly person's wrist"
              loading="eager"
              fetchpriority="high"
            />
          </div>
          <div class="hero__floating-mobile-grid">
            ${hero.floatingMetrics
              .map(
                (m) => `
              <div class="hero-float ${floatClass[m.id]}">
                <div class="hero-float__icon hero-float__icon--${m.tone}">
                  ${iconSvg(floatIcons[m.id], "icon", 19)}
                </div>
                <div>
                  <div class="hero-float__label">${m.label}</div>
                  <div class="hero-float__value">${m.value}</div>
                  <div class="hero-float__sub">${m.status}</div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderProblemSection() {
  const { problems } = SITE_CONTENT;
  return `
    <section class="section-pad problem-section" id="problem">
      <div class="container">
        <div class="problem-layout">
          <div class="problem-photo-wrap reveal">
            <div class="problem-photo">
              <img
                src="./public/images/elderly-independent.jpg"
                alt="Elderly parent living independently at home wearing a Staywell safety band"
                loading="lazy"
              />
            </div>
            <div class="problem-photo-caption">
              <div>
                <strong>Independence Without Worry</strong>
                <span>Quiet, reliable protection for seniors living on their own</span>
              </div>
              <span class="demo-pill" style="background:rgba(32,159,145,0.28);border-color:rgba(126,227,215,0.4);color:#A8F0E7;">
                60+ Care
              </span>
            </div>
          </div>

          <div class="reveal">
            <div class="section-header" style="margin-bottom:32px;">
              <span class="eyebrow eyebrow--orange">${problems.eyebrow}</span>
              <h2 class="section-title">${problems.heading}</h2>
              <p class="section-subtitle">${problems.subheading}</p>
            </div>
            <div class="problem-list">
              ${problems.items
                .map(
                  (item) => `
                <article class="problem-card">
                  <div class="problem-card__icon">
                    ${iconSvg(item.icon, "icon", 22)}
                  </div>
                  <div>
                    <span class="problem-card__num">${item.number}</span>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                  </div>
                </article>
              `
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderSolutionSection() {
  const { solution } = SITE_CONTENT;
  return `
    <section class="section-pad" id="solution">
      <div class="container">
        <div class="section-header section-header--center reveal">
          <span class="eyebrow">${solution.eyebrow}</span>
          <h2 class="section-title">${solution.heading}</h2>
          <p class="section-subtitle">${solution.subheading}</p>
        </div>

        <div class="solution-grid">
          ${solution.features
            .map(
              (f) => `
            <article class="feature-card reveal">
              <div class="feature-card__icon feature-card__icon--${f.accent}">
                ${iconSvg(f.icon, "icon", 24)}
              </div>
              <h3>${f.title}</h3>
              <p>${f.description}</p>
            </article>
          `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

export function renderHowItWorksSection() {
  const { howItWorks } = SITE_CONTENT;
  return `
    <section class="section-pad how-section" id="how-it-works">
      <div class="container">
        <div class="section-header section-header--center reveal">
          <span class="eyebrow eyebrow--dark">${howItWorks.eyebrow}</span>
          <h2 class="section-title section-title--white">${howItWorks.heading}</h2>
          <p class="section-subtitle section-subtitle--light">${howItWorks.subheading}</p>
        </div>

        <div class="timeline-grid" id="timelineSteps">
          ${howItWorks.steps
            .map(
              (s, idx) => `
            <button type="button" class="timeline-step ${idx === 0 ? "active" : ""}" data-step-index="${idx}">
              <div class="timeline-step__top">
                <span class="timeline-step__badge">${s.step}</span>
                <span class="timeline-step__icon">${iconSvg(s.icon, "icon", 21)}</span>
              </div>
              <h3>${s.title}</h3>
              <p>${s.description}</p>
              <div class="timeline-step__detail">${s.detail}</div>
            </button>
          `
            )
            .join("")}
        </div>

        <div class="escalation-bar reveal">
          <div>
            <strong style="display:block;font-family:var(--font-display);font-size:1.05rem;">Alerts That Don’t Get Missed</strong>
            <span style="font-size:0.86rem;color:rgba(255,255,255,0.75);">Automatic multi-step escalation until a caregiver acknowledges</span>
          </div>
          <div class="escalation-chain">
            <span class="escalation-chip">${iconSvg("vibrate", "icon", 15)} 1. Band Vibrates</span>
            <span aria-hidden="true">→</span>
            <span class="escalation-chip">${iconSvg("smartphone", "icon", 15)} 2. App Push</span>
            <span aria-hidden="true">→</span>
            <span class="escalation-chip">${iconSvg("messageCircle", "icon", 15)} 3. SMS Alert</span>
            <span aria-hidden="true">→</span>
            <span class="escalation-chip escalation-chip--final">${iconSvg("phoneCall", "icon", 15)} 4. Automated Call</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderShowcaseSection() {
  const { showcase } = SITE_CONTENT;
  return `
    <section class="section-pad showcase-section" id="showcase">
      <div class="container showcase-grid">
        <div class="showcase-stage reveal">
          <div class="showcase-tabs" role="tablist" aria-label="Product views">
            <button type="button" class="showcase-tab active" data-view="closeup" role="tab" aria-selected="true">
              Studio Close-Up
            </button>
            <button type="button" class="showcase-tab" data-view="wrist" role="tab" aria-selected="false">
              On-Wrist Comfort
            </button>
            <button type="button" class="showcase-tab" data-view="app" role="tab" aria-selected="false">
              Caregiver Mobile App
            </button>
          </div>
          <div class="showcase-media" id="showcaseMedia">
            <img
              src="./public/images/band-closeup.jpg"
              alt="Close-up studio view of Staywell smart wearable safety band showing optical heart-rate sensor and sleek casing"
            />
          </div>
        </div>

        <div class="reveal">
          <span class="eyebrow">${showcase.eyebrow}</span>
          <h2 class="section-title">${showcase.heading}</h2>
          <p class="section-subtitle">${showcase.subheading}</p>
          <div class="spec-list">
            ${showcase.specs
              .map(
                (spec) => `
              <div class="spec-item">
                <span class="spec-item__label">${spec.label}</span>
                <span class="spec-item__value">${spec.value}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}
