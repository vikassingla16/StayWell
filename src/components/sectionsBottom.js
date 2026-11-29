import { PRICING_CONFIG } from "../config/pricing.js";
import { SITE_CONTENT } from "../data/content.js";
import { iconSvg } from "./icons.js";
import { renderLogo } from "./sectionsTop.js";

export function renderPricingSection(state) {
  const { buyerType, billingCycle } = state;
  const hw = PRICING_CONFIG.hardware[buyerType];
  const isYearly = billingCycle === "yearly";

  return `
    <section class="section-pad" id="packages">
      <div class="container">
        <div class="section-header section-header--center reveal">
          <span class="eyebrow">Packages & Pricing</span>
          <h2 class="section-title">Simple Hardware. Optional Care Plans.</h2>
          <p class="section-subtitle">
            Every Staywell package separates the <strong>one-time safety band purchase</strong> from the
            <strong>optional recurring subscription</strong> — giving families full flexibility.
          </p>
        </div>

        <div class="pricing-controls">
          <div class="segmented" role="group" aria-label="Customer type">
            <button type="button" class="${buyerType === "individual" ? "active" : ""}" data-buyer="individual">
              Individual / Family (₹1,799)
            </button>
            <button type="button" class="${buyerType === "institutional" ? "active" : ""}" data-buyer="institutional">
              Institutional Bulk (₹1,499/band)
            </button>
          </div>

          <div class="segmented" role="group" aria-label="Billing cycle">
            <button type="button" class="${!isYearly ? "active" : ""}" data-billing="monthly">
              Monthly Subscription
            </button>
            <button type="button" class="${isYearly ? "active" : ""}" data-billing="yearly">
              Yearly Subscription
            </button>
          </div>
        </div>

        <div class="hardware-banner">
          <div>
            <span class="eyebrow" style="margin-bottom:8px;">Step 1 · One-Time Hardware Purchase</span>
            <h3 style="font-size:1.25rem;margin-bottom:4px;">${hw.label}</h3>
            <p style="margin:0;font-size:0.9rem;color:var(--slate-500);">${hw.note}</p>
          </div>
          <div style="text-align:right;">
            <div class="hardware-banner__price">₹${hw.price.toLocaleString("en-IN")}</div>
            <div style="font-size:0.84rem;color:var(--teal-dark);font-weight:600;">${hw.unitLabel}</div>
          </div>
        </div>

        <div class="pricing-grid">
          ${PRICING_CONFIG.packages
            .map((pkg) => {
              let priceHtml = "";
              let periodHtml = "";

              if (pkg.priceDisplayMode === "included") {
                priceHtml = "₹0";
                periodHtml = "No recurring subscription required";
              } else if (pkg.priceDisplayMode === "fixed" && typeof pkg.monthlySubscriptionPrice === "number") {
                if (isYearly) {
                  const yearlyAmount =
                    pkg.monthlySubscriptionPrice * PRICING_CONFIG.billing.yearlyMonthsEquivalent;
                  priceHtml = `₹${yearlyAmount.toLocaleString("en-IN")}`;
                  periodHtml = `/ year (configurable from ₹${pkg.monthlySubscriptionPrice}/mo reference)`;
                } else {
                  priceHtml = `₹${pkg.monthlySubscriptionPrice}`;
                  periodHtml = `/ month · optional recurring plan`;
                }
              } else {
                priceHtml = "Custom";
                periodHtml = `${pkg.configurableLabel} · Confirm via enquiry`;
              }

              return `
                <article class="pricing-card ${pkg.highlighted ? "pricing-card--featured" : ""}">
                  ${
                    pkg.badge
                      ? `<span class="pricing-badge ${pkg.highlighted ? "" : "pricing-badge--teal"}">${pkg.badge}</span>`
                      : ""
                  }
                  <h3>${pkg.name}</h3>
                  <p class="pricing-card__tagline">${pkg.tagline}</p>
                  <div class="pricing-card__price-box">
                    <div class="pricing-card__amount">${priceHtml}</div>
                    <div class="pricing-card__period">${periodHtml}</div>
                    <div class="pricing-card__hw-note">
                      + ₹${hw.price.toLocaleString("en-IN")} one-time band hardware
                    </div>
                  </div>
                  <ul class="pricing-features">
                    ${pkg.features
                      .map(
                        (feat) => `
                      <li>
                        ${iconSvg("check", "icon", 17)}
                        <span>${feat}</span>
                      </li>
                    `
                      )
                      .join("")}
                  </ul>
                  <button
                    type="button"
                    class="btn ${pkg.highlighted ? "btn--primary" : "btn--navy"}"
                    data-select-package="${pkg.name}"
                    style="width:100%"
                  >
                    <span>${pkg.ctaLabel}</span>
                    ${iconSvg("arrowRight", "icon", 17)}
                  </button>
                </article>
              `;
            })
            .join("")}
        </div>

        <div class="pricing-actions">
          <button type="button" class="btn btn--outline" id="openCompareModalBtn">
            ${iconSvg("sliders", "icon", 18)}
            <span>Compare Plans in Detail</span>
          </button>
        </div>
        <p style="text-align:center;font-size:0.84rem;color:var(--slate-500);margin:16px auto 0;max-width:680px;">
          Note: ₹1,799 individual band, ₹1,499 institutional bulk band, and ₹99/month optional subscription reflect Staywell's reference pricing model. Additional tiers and annual rates are configurable for pilot deployments.
        </p>
      </div>
    </section>
  `;
}

export function renderWhyChooseSection() {
  const { whyChoose } = SITE_CONTENT;
  const firstSix = whyChoose.reasons.slice(0, 6);
  const seventh = whyChoose.reasons[6];

  return `
    <section class="section-pad why-section" id="why-staywell">
      <div class="container">
        <div class="section-header reveal">
          <span class="eyebrow">${whyChoose.eyebrow}</span>
          <h2 class="section-title">${whyChoose.heading}</h2>
          <p class="section-subtitle">${whyChoose.subheading}</p>
        </div>

        <div class="why-grid">
          ${firstSix
            .map(
              (r) => `
            <article class="why-card reveal">
              <div class="feature-card__icon feature-card__icon--teal">
                ${iconSvg(r.icon, "icon", 22)}
              </div>
              <h3 style="font-size:1.12rem;margin-bottom:8px;">${r.title}</h3>
              <p style="margin:0;color:var(--slate-500);font-size:0.93rem;">${r.description}</p>
            </article>
          `
            )
            .join("")}
          <article class="why-card why-card--wide reveal">
            <div>
              <span class="eyebrow eyebrow--dark" style="margin-bottom:10px;">Families & Institutions</span>
              <h3 style="font-size:1.4rem;margin-bottom:8px;">${seventh.title}</h3>
              <p style="margin:0;font-size:0.98rem;">${seventh.description}</p>
            </div>
            <a href="#contact" class="btn btn--orange">Request Institutional Quote</a>
          </article>
        </div>
      </div>
    </section>
  `;
}

export function renderAudienceSection() {
  const { audiences } = SITE_CONTENT;
  return `
    <section class="section-pad" id="who-its-for">
      <div class="container">
        <div class="section-header section-header--center reveal">
          <span class="eyebrow">${audiences.eyebrow}</span>
          <h2 class="section-title">${audiences.heading}</h2>
          <p class="section-subtitle">${audiences.subheading}</p>
        </div>

        <div class="audience-grid">
          ${audiences.cards
            .map(
              (card) => `
            <article class="audience-card reveal">
              <div class="audience-card__media">
                <img src="${card.image}" alt="${card.imageAlt}" loading="lazy" />
                <span class="audience-card__tag">${card.title}</span>
              </div>
              <div class="audience-card__body">
                <blockquote class="audience-card__quote">${card.quote}</blockquote>
                <p>${card.description}</p>
                <ul class="audience-card__points">
                  ${card.points
                    .map(
                      (pt) => `
                    <li>${iconSvg("checkCircle", "icon", 16)} <span>${pt}</span></li>
                  `
                    )
                    .join("")}
                </ul>
              </div>
            </article>
          `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function renderTrendSvg(values) {
  const w = 440;
  const h = 135;
  const padX = 16;
  const padY = 18;
  const min = Math.min(...values) - 4;
  const max = Math.max(...values) + 4;
  const stepX = (w - padX * 2) / (values.length - 1);

  const pts = values.map((v, i) => {
    const x = padX + i * stepX;
    const y = h - padY - ((v - min) / (max - min)) * (h - padY * 2);
    return { x, y, v };
  });

  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${h - 8} L${pts[0].x.toFixed(1)},${h - 8} Z`;

  return `
    <svg viewBox="0 0 ${w} ${h}" width="100%" height="145" role="img" aria-label="Sample heart-rate trend graph">
      <defs>
        <linearGradient id="hrAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#34B7A8" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="#34B7A8" stop-opacity="0.02"/>
        </linearGradient>
      </defs>
      <path d="${areaPath}" fill="url(#hrAreaGrad)"/>
      <path d="${linePath}" fill="none" stroke="#7EE3D7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      ${pts
        .map(
          (p, i) =>
            `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${i === pts.length - 1 ? 5 : 3}" fill="${
              i === pts.length - 1 ? "#F28C38" : "#7EE3D7"
            }"/>`
        )
        .join("")}
    </svg>
  `;
}

export function renderDashboardSection(state) {
  const { dashboardDemo } = SITE_CONTENT;
  const member =
    dashboardDemo.members.find((m) => m.id === state.activeMemberId) || dashboardDemo.members[0];
  const isAcknowledged = state.acknowledgedIds.includes(member.id);
  const values = state.trendRange === "7d" ? member.trend7d : member.trend24h;
  const showWarning = member.alertState === "alert" && !isAcknowledged;

  return `
    <section class="section-pad dashboard-section" id="dashboard">
      <div class="container">
        <div class="section-header section-header--center reveal">
          <span class="eyebrow">${dashboardDemo.eyebrow}</span>
          <h2 class="section-title">${dashboardDemo.heading}</h2>
          <p class="section-subtitle">${dashboardDemo.subheading}</p>
        </div>

        <div class="dashboard-shell reveal">
          <div class="dashboard-topbar">
            <div class="member-pills" role="group" aria-label="Select connected family member">
              ${dashboardDemo.members
                .map(
                  (m) => `
                <button type="button" class="member-pill ${m.id === member.id ? "active" : ""}" data-member="${m.id}">
                  ${m.name}
                </button>
              `
                )
                .join("")}
            </div>
            <span class="demo-pill">${dashboardDemo.badge}</span>
          </div>

          <div class="dashboard-grid">
            <div class="dash-card">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:18px;flex-wrap:wrap;">
                <div>
                  <h3 style="font-size:1.3rem;color:#fff;margin-bottom:4px;">${member.name}</h3>
                  <div style="font-size:0.86rem;color:rgba(255,255,255,0.72);">${member.relation}</div>
                </div>
                <span style="font-size:0.82rem;color:#82E0D4;background:rgba(32,159,145,0.2);padding:6px 12px;border-radius:999px;font-weight:600;">
                  ${member.bandStatus}
                </span>
              </div>

              <div class="dash-stat-row">
                <div style="background:rgba(255,255,255,0.05);padding:16px;border-radius:14px;">
                  <div style="font-size:0.8rem;color:rgba(255,255,255,0.7);margin-bottom:4px;">Current Sample Heart Rate</div>
                  <div class="dash-hr-value">${member.currentHr} <span style="font-size:1rem;font-weight:600;">BPM</span></div>
                  <div style="font-size:0.78rem;color:rgba(255,255,255,0.68);margin-top:4px;">${member.hrRange}</div>
                </div>
                <div style="background:rgba(255,255,255,0.05);padding:16px;border-radius:14px;">
                  <div style="font-size:0.8rem;color:rgba(255,255,255,0.7);margin-bottom:4px;">Trend View</div>
                  <div style="display:flex;gap:8px;margin-top:10px;">
                    <button type="button" class="member-pill ${state.trendRange === "24h" ? "active" : ""}" data-trend="24h" style="padding:6px 12px;font-size:0.8rem;">24 Hours</button>
                    <button type="button" class="member-pill ${state.trendRange === "7d" ? "active" : ""}" data-trend="7d" style="padding:6px 12px;font-size:0.8rem;">7 Days</button>
                  </div>
                </div>
              </div>

              <div style="background:rgba(11,25,38,0.55);border-radius:14px;padding:14px 16px;">
                <div style="display:flex;justify-content:space-between;font-size:0.82rem;color:rgba(255,255,255,0.72);margin-bottom:6px;">
                  <span>Heart-Rate Trend Graph (Illustrative)</span>
                  <span>${state.trendRange === "7d" ? "Last 7 Days" : "Last 24 Hours"}</span>
                </div>
                ${renderTrendSvg(values)}
              </div>
            </div>

            <div class="dash-card">
              <h3 style="font-size:1.1rem;color:#fff;margin-bottom:14px;">Emergency Alert & Acknowledgement</h3>
              <div class="alert-banner ${showWarning ? "alert-banner--warning" : "alert-banner--clear"}">
                <div>
                  <strong style="display:block;font-size:0.96rem;color:#fff;">
                    ${isAcknowledged ? "Alert Acknowledged by Caregiver" : member.alertTitle}
                  </strong>
                  <span style="font-size:0.82rem;color:rgba(255,255,255,0.84);">
                    ${
                      isAcknowledged
                        ? "Family notified: Caregiver confirmed response is on the way."
                        : member.alertDetail
                    }
                  </span>
                </div>
                ${
                  member.alertState === "alert"
                    ? `<button type="button" class="btn btn--sm ${
                        isAcknowledged ? "btn--outline" : "btn--orange"
                      }" id="ackAlertBtn">${isAcknowledged ? "Reset Sample Alert" : "Acknowledge Alert"}</button>`
                    : `<span style="font-size:0.8rem;font-weight:700;color:#82E0D4;">No Action Needed</span>`
                }
              </div>

              <h4 style="font-size:0.95rem;color:rgba(255,255,255,0.88);margin:0 0 12px;">Recent Activity Feed</h4>
              <div class="activity-feed">
                ${
                  isAcknowledged
                    ? `<div class="activity-item">
                        <span class="activity-dot activity-dot--normal"></span>
                        <div><strong>Just now</strong> · Alert acknowledged in Caregiver Dashboard</div>
                      </div>`
                    : ""
                }
                ${member.activities
                  .map(
                    (act) => `
                  <div class="activity-item">
                    <span class="activity-dot activity-dot--${act.status}"></span>
                    <div><strong>${act.time}</strong> · ${act.text}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>

          <p style="margin:18px 0 0;font-size:0.8rem;color:rgba(255,255,255,0.62);text-align:center;">
            Visual mockup using sample data for product demonstration only. Staywell is not a certified medical device.
          </p>
        </div>
      </div>
    </section>
  `;
}

export function renderTestimonialsSection() {
  const { testimonials } = SITE_CONTENT;
  return `
    <section class="section-pad testimonials-section" id="testimonials">
      <div class="container">
        <div class="section-header section-header--center reveal">
          <span class="eyebrow eyebrow--orange">${testimonials.eyebrow}</span>
          <h2 class="section-title">${testimonials.heading}</h2>
          <p class="section-subtitle">${testimonials.subheading}</p>
        </div>

        <div class="testimonials-grid">
          ${testimonials.items
            .map(
              (item) => `
            <article class="testimonial-card reveal">
              <div>
                <span class="testimonial-demo-badge">${testimonials.label}</span>
                <p class="testimonial-quote">${item.quote}</p>
              </div>
              <div class="testimonial-meta">
                <strong>${item.persona}</strong>
                <span>${item.context} · ${item.tag}</span>
              </div>
            </article>
          `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

export function renderFaqSection(openIndex = 0) {
  const { faqs } = SITE_CONTENT;
  return `
    <section class="section-pad faq-section" id="faq">
      <div class="container faq-layout">
        <div class="reveal">
          <span class="eyebrow">Frequently Asked Questions</span>
          <h2 class="section-title">Clear Answers for Families & Care Homes</h2>
          <p class="section-subtitle">
            Everything you need to know about how the Staywell safety band, caregiver setup, and optional subscriptions work.
          </p>
          <div class="faq-support-box">
            <h3 style="font-size:1.1rem;margin-bottom:8px;">Caregiver-Led Support in Simple Language</h3>
            <p style="font-size:0.9rem;color:var(--slate-500);margin:0 0 16px;">
              Have a question for your parents' home or an eldercare facility? Our onboarding team helps via phone call or WhatsApp.
            </p>
            <a href="#contact" class="btn btn--primary btn--sm">Ask Our Team</a>
          </div>
        </div>

        <div class="faq-list reveal" id="faqList">
          ${faqs
            .map(
              (item, idx) => `
            <div class="faq-item ${idx === openIndex ? "open" : ""}" data-faq-index="${idx}">
              <button type="button" class="faq-trigger" aria-expanded="${idx === openIndex ? "true" : "false"}">
                <span>${item.question}</span>
                ${iconSvg("chevronDown", "icon", 20)}
              </button>
              <div class="faq-answer">
                <p style="margin:0;">${item.answer}</p>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

export function renderContactSection(state) {
  const enquiryTypes = [
    "Individual Customer",
    "Institutional Partnership",
    "Bulk Order",
    "General Enquiry"
  ];

  return `
    <section class="section-pad contact-section" id="contact">
      <div class="container contact-grid">
        <div class="reveal">
          <span class="eyebrow eyebrow--dark">Get In Touch</span>
          <h2 class="section-title section-title--white">Bring Staywell Home or to Your Care Facility</h2>
          <p class="section-subtitle section-subtitle--light">
            Whether you are ordering one band for your parents, configuring remote setup from abroad, or exploring institutional bulk pricing (₹1,499/band), send us your details below.
          </p>

          <div class="contact-info-cards">
            <div class="contact-info-card">
              <span style="color:#7EE3D7;">${iconSvg("users", "icon", 22)}</span>
              <div>
                <strong style="display:block;font-size:0.95rem;">Individual & NRI Families</strong>
                <span style="font-size:0.86rem;color:rgba(255,255,255,0.75);">₹1,799 one-time band + caregiver-led onboarding support</span>
              </div>
            </div>
            <div class="contact-info-card">
              <span style="color:#F7B277;">${iconSvg("building", "icon", 22)}</span>
              <div>
                <strong style="display:block;font-size:0.95rem;">Old-Age Homes & Eldercare Providers</strong>
                <span style="font-size:0.86rem;color:rgba(255,255,255,0.75);">₹1,499/band institutional bulk pricing & pilot enquiries</span>
              </div>
            </div>
            <div class="contact-info-card">
              <span style="color:#7EE3D7;">${iconSvg("phoneCall", "icon", 22)}</span>
              <div>
                <strong style="display:block;font-size:0.95rem;">Call & WhatsApp Support</strong>
                <span style="font-size:0.86rem;color:rgba(255,255,255,0.75);">Friendly guidance in simple language for families and seniors</span>
              </div>
            </div>
          </div>
        </div>

        <div class="contact-form-card reveal">
          <h3 style="font-size:1.5rem;margin-bottom:6px;">Send an Enquiry</h3>
          <p style="font-size:0.9rem;color:var(--slate-500);margin:0 0 18px;">
            Choose your enquiry type and our team will follow up promptly.
          </p>

          <form id="contactForm" novalidate>
            <div class="enquiry-pills" role="group" aria-label="Enquiry type">
              ${enquiryTypes
                .map(
                  (type) => `
                <button
                  type="button"
                  class="enquiry-pill ${state.selectedEnquiryType === type ? "active" : ""}"
                  data-enquiry-type="${type}"
                >
                  ${type}
                </button>
              `
                )
                .join("")}
            </div>

            <div class="form-grid">
              <div class="form-group">
                <label for="contactName">Full Name *</label>
                <input id="contactName" name="name" type="text" placeholder="e.g., Priya Kulkarni" required />
              </div>
              <div class="form-group">
                <label for="contactPhone">Phone / WhatsApp Number *</label>
                <input id="contactPhone" name="phone" type="tel" placeholder="+91 98XXXXXXXX" required />
              </div>
            </div>

            <div class="form-grid">
              <div class="form-group">
                <label for="contactEmail">Email Address *</label>
                <input id="contactEmail" name="email" type="email" placeholder="you@example.com" required />
              </div>
              <div class="form-group">
                <label for="contactPackage">Package Interest</label>
                <select id="contactPackage" name="selectedPackage">
                  <option value="Basic" ${state.selectedPackage === "Basic" ? "selected" : ""}>Basic (Band Only · ₹1,799 / ₹1,499 bulk)</option>
                  <option value="Smart Care" ${state.selectedPackage === "Smart Care" ? "selected" : ""}>Smart Care (Most Popular · ₹99/mo ref.)</option>
                  <option value="Premium Care" ${state.selectedPackage === "Premium Care" ? "selected" : ""}>Premium Care (Configurable Pilot Tier)</option>
                  <option value="Institutional Bulk" ${state.selectedPackage === "Institutional Bulk" ? "selected" : ""}>Institutional / Bulk Enquiry</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label for="contactQty">Estimated Number of Bands</label>
              <input id="contactQty" name="bandQuantity" type="number" min="1" max="5000" value="${state.bandQuantity}" />
            </div>

            <div class="form-group">
              <label for="contactMessage">Message *</label>
              <textarea
                id="contactMessage"
                name="message"
                rows="3"
                placeholder="Tell us about your parents' needs, city, or care home requirements..."
                required
              ></textarea>
            </div>

            <button type="submit" class="btn btn--primary" style="width:100%;" id="contactSubmitBtn">
              <span>Submit Enquiry</span>
              ${iconSvg("send", "icon", 17)}
            </button>
            <div id="contactFormStatus" aria-live="polite"></div>
          </form>
        </div>
      </div>
    </section>
  `;
}

export function renderFooter() {
  const { brand } = SITE_CONTENT;
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            ${renderLogo(true)}
            <p style="margin:16px 0 0;font-size:0.9rem;max-width:300px;line-height:1.65;">
              Proactive fall detection, heart-rate monitoring, and multi-channel caregiver alerts crafted for elderly safety and family peace of mind.
            </p>
            <div class="social-row" aria-label="Social media">
              <a href="#contact" class="social-btn" aria-label="LinkedIn">${iconSvg("users", "icon", 17)}</a>
              <a href="#contact" class="social-btn" aria-label="WhatsApp Support">${iconSvg("messageCircle", "icon", 17)}</a>
              <a href="#contact" class="social-btn" aria-label="Email Staywell">${iconSvg("mail", "icon", 17)}</a>
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul class="footer-links">
              <li><a href="#problem">The Problem</a></li>
              <li><a href="#how-it-works">How Staywell Works</a></li>
              <li><a href="#why-staywell">Why Choose Us</a></li>
              <li><a href="#who-its-for">About Us & Segments</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4>Product & Plans</h4>
            <ul class="footer-links">
              <li><a href="#solution">Smart Safety Features</a></li>
              <li><a href="#showcase">Product Showcase</a></li>
              <li><a href="#packages">Packages & Pricing</a></li>
              <li><a href="#dashboard">Caregiver Preview</a></li>
              <li><a href="#contact">Bulk & Care Homes</a></li>
            </ul>
          </div>

          <div>
            <h4>Support & Legal</h4>
            <ul class="footer-links">
              <li><a href="#contact">Contact Us</a></li>
              <li><button type="button" data-legal-modal="privacy">Privacy Policy</button></li>
              <li><button type="button" data-legal-modal="terms">Terms and Conditions</button></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <div>${brand.disclaimer}</div>
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;">
            <span>© ${new Date().getFullYear()} Staywell · Living alone, never alone.</span>
            <span>Individual Band: ₹1,799 · Institutional Bulk: ₹1,499/band · Optional Subscription: ₹99/mo reference</span>
          </div>
        </div>
      </div>
    </footer>
  `;
}

export function renderModals() {
  const rowsHtml = PRICING_CONFIG.comparisonRows
    .map((row) => {
      const fmt = (val) => {
        if (val === true) return `<span style="color:var(--teal-dark);font-weight:700;">✓ Included</span>`;
        if (val === false) return `<span style="color:var(--slate-500);">—</span>`;
        return `<span>${val}</span>`;
      };
      return `
        <tr>
          <td><strong>${row.feature}</strong></td>
          <td>${fmt(row.basic)}</td>
          <td>${fmt(row.smartCare)}</td>
          <td>${fmt(row.premiumCare)}</td>
        </tr>
      `;
    })
    .join("");

  return `
    <div class="modal-backdrop" id="compareModal" role="dialog" aria-modal="true" aria-labelledby="compareTitle">
      <div class="modal-card">
        <button type="button" class="modal-close" data-close-modal="compareModal" aria-label="Close comparison">
          ${iconSvg("x", "icon", 18)}
        </button>
        <span class="eyebrow">Plan Comparison</span>
        <h3 id="compareTitle" style="font-size:1.6rem;">Compare Staywell Packages</h3>
        <p style="color:var(--slate-500);margin:6px 0 0;font-size:0.93rem;">
          All plans require a one-time Staywell band hardware purchase (₹1,799 individual or ₹1,499 institutional bulk).
        </p>
        <div style="overflow-x:auto;">
          <table class="compare-table">
            <thead>
              <tr>
                <th>Capability</th>
                <th>Basic (₹0/mo)</th>
                <th>Smart Care (₹99/mo ref.)</th>
                <th>Premium Care (Configurable)</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="modal-backdrop" id="legalModal" role="dialog" aria-modal="true" aria-labelledby="legalTitle">
      <div class="modal-card" style="max-width:640px;">
        <button type="button" class="modal-close" data-close-modal="legalModal" aria-label="Close dialog">
          ${iconSvg("x", "icon", 18)}
        </button>
        <h3 id="legalTitle" style="font-size:1.45rem;margin-bottom:12px;">Policy Information</h3>
        <div id="legalBody" style="font-size:0.94rem;color:var(--slate-700);line-height:1.7;"></div>
      </div>
    </div>
  `;
}
