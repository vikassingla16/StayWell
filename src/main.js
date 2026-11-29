import { iconSvg } from "./components/icons.js";
import {
  renderNavbar,
  renderHero,
  renderProblemSection,
  renderSolutionSection,
  renderHowItWorksSection,
  renderShowcaseSection
} from "./components/sectionsTop.js";
import {
  renderPricingSection,
  renderWhyChooseSection,
  renderAudienceSection,
  renderDashboardSection,
  renderTestimonialsSection,
  renderFaqSection,
  renderContactSection,
  renderFooter,
  renderModals
} from "./components/sectionsBottom.js";

const appState = {
  buyerType: "individual", // 'individual' | 'institutional'
  billingCycle: "monthly", // 'monthly' | 'yearly'
  activeMemberId: "kavita",
  trendRange: "24h",
  acknowledgedIds: [],
  openFaqIndex: 0,
  selectedEnquiryType: "Individual Customer",
  selectedPackage: "Smart Care",
  bandQuantity: 1
};

function renderPage() {
  const app = document.getElementById("app");
  app.innerHTML = `
    ${renderNavbar()}
    <main>
      ${renderHero()}
      ${renderProblemSection()}
      ${renderSolutionSection()}
      ${renderHowItWorksSection()}
      ${renderShowcaseSection()}
      <div id="pricingMount">${renderPricingSection(appState)}</div>
      ${renderWhyChooseSection()}
      ${renderAudienceSection()}
      <div id="dashboardMount">${renderDashboardSection(appState)}</div>
      ${renderTestimonialsSection()}
      ${renderFaqSection(appState.openFaqIndex)}
      <div id="contactMount">${renderContactSection(appState)}</div>
    </main>
    ${renderFooter()}
    ${renderModals()}
  `;

  setupGlobalInteractions();
  setupPricingListeners();
  setupDashboardListeners();
  setupContactFormListeners();
  setupScrollReveals();
}

function setupGlobalInteractions() {
  // Sticky navbar shadow
  const navbar = document.getElementById("navbar");
  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 18) {
        navbar?.classList.add("scrolled");
      } else {
        navbar?.classList.remove("scrolled");
      }
    },
    { passive: true }
  );

  // Mobile menu toggle
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  mobileBtn?.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mobileDrawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      mobileBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // How It Works timeline step click
  const timelineSteps = document.querySelectorAll("#timelineSteps .timeline-step");
  timelineSteps.forEach((btn) => {
    btn.addEventListener("click", () => {
      timelineSteps.forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Product showcase view switcher
  const showcaseTabs = document.querySelectorAll(".showcase-tab");
  const showcaseMedia = document.getElementById("showcaseMedia");

  showcaseTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      showcaseTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const view = tab.getAttribute("data-view");
      if (view === "closeup") {
        showcaseMedia.innerHTML = `
          <img
            src="./public/images/band-closeup.jpg"
            alt="Close-up studio view of Staywell smart wearable safety band showing optical heart-rate sensor and sleek casing"
          />
        `;
      } else if (view === "wrist") {
        showcaseMedia.innerHTML = `
          <img
            src="./public/images/band-wrist-alt.jpg"
            alt="Staywell safety band worn naturally on an elderly user's wrist"
          />
        `;
      } else {
        showcaseMedia.innerHTML = `
          <div class="app-showcase-frame">
            <div class="phone-mock">
              <div class="phone-mock__notch"></div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <strong style="font-size:0.86rem;">Staywell Caregiver</strong>
                <span style="font-size:0.68rem;background:#E5F4F1;color:#167E72;padding:2px 8px;border-radius:999px;font-weight:700;">Connected</span>
              </div>
              <div class="phone-mock__card">
                <div style="font-size:0.7rem;color:#5B6B7C;">Mother · Heart Rate</div>
                <div style="font-size:1.45rem;font-weight:800;color:#12283B;">72 <span style="font-size:0.78rem;font-weight:600;">BPM</span></div>
                <div style="font-size:0.68rem;color:#167E72;">Steady daily trend · Band 84%</div>
              </div>
              <div class="phone-mock__alert">
                <div style="font-size:0.72rem;font-weight:700;color:#D9721F;">Escalation Loop Ready</div>
                <div style="font-size:0.68rem;color:#334556;margin-top:3px;">Band Vibration → App Push → SMS → Automated Call</div>
              </div>
            </div>
            <div style="max-width:250px;">
              <span class="eyebrow eyebrow--dark" style="margin-bottom:10px;">Caregiver Mobile App</span>
              <h3 style="font-size:1.35rem;color:#fff;margin-bottom:8px;">Peace of Mind in One Glance</h3>
              <p style="font-size:0.88rem;color:rgba(255,255,255,0.8);margin:0;">
                Review heart-rate trends, receive instant alerts, and acknowledge notifications so everyone in the family knows help is on the way.
              </p>
            </div>
          </div>
        `;
      }
    });
  });

  // FAQ accordion
  const faqItems = document.querySelectorAll("#faqList .faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    trigger?.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      faqItems.forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Legal modals
  const legalModal = document.getElementById("legalModal");
  const legalTitle = document.getElementById("legalTitle");
  const legalBody = document.getElementById("legalBody");

  document.querySelectorAll("[data-legal-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.getAttribute("data-legal-modal");
      if (type === "privacy") {
        legalTitle.textContent = "Staywell Privacy Policy (Summary)";
        legalBody.innerHTML = `
          <p>Staywell collects only the information needed to deliver wearable safety alerts, heart-rate trend summaries, and caregiver enquiries.</p>
          <p>Enquiry details submitted on this website (name, phone, email, and message) are used solely to respond to your family or institutional request. Sensor readings in the caregiver application are shared only with authorized family members or care-home staff linked by the caregiver during onboarding.</p>
        `;
      } else {
        legalTitle.textContent = "Terms and Conditions (Summary)";
        legalBody.innerHTML = `
          <p>Staywell is a proactive wearable safety and wellness monitoring solution designed for elderly users, families, and eldercare providers.</p>
          <p><strong>Important Notice:</strong> Staywell is not a certified medical device and does not replace emergency services, clinical diagnosis, or medical treatment. Hardware pricing (₹1,799 individual / ₹1,499 institutional bulk) and optional subscription plans (₹99/month reference) are subject to pilot configuration and regional availability.</p>
        `;
      }
      legalModal.classList.add("open");
    });
  });

  // Modal close handlers
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-close-modal");
      document.getElementById(id)?.classList.remove("open");
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        backdrop.classList.remove("open");
      }
    });
  });
}

function remountVisible(mountEl, html) {
  if (!mountEl) return;
  mountEl.innerHTML = html;
  mountEl.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
}

function setupPricingListeners() {
  const mount = document.getElementById("pricingMount");
  if (!mount) return;

  mount.querySelectorAll("[data-buyer]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.buyerType = btn.getAttribute("data-buyer");
      if (appState.buyerType === "institutional") {
        appState.selectedEnquiryType = "Bulk Order";
        appState.bandQuantity = 20;
      } else {
        appState.selectedEnquiryType = "Individual Customer";
        appState.bandQuantity = 1;
      }
      remountVisible(mount, renderPricingSection(appState));
      setupPricingListeners();
      // Sync contact form defaults cleanly
      const contactMount = document.getElementById("contactMount");
      if (contactMount) {
        remountVisible(contactMount, renderContactSection(appState));
        setupContactFormListeners();
      }
    });
  });

  mount.querySelectorAll("[data-billing]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.billingCycle = btn.getAttribute("data-billing");
      remountVisible(mount, renderPricingSection(appState));
      setupPricingListeners();
    });
  });

  mount.querySelectorAll("[data-select-package]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.selectedPackage = btn.getAttribute("data-select-package");
      const contactMount = document.getElementById("contactMount");
      if (contactMount) {
        remountVisible(contactMount, renderContactSection(appState));
        setupContactFormListeners();
      }
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("openCompareModalBtn")?.addEventListener("click", () => {
    document.getElementById("compareModal")?.classList.add("open");
  });
}

function setupDashboardListeners() {
  const mount = document.getElementById("dashboardMount");
  if (!mount) return;

  mount.querySelectorAll("[data-member]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.activeMemberId = btn.getAttribute("data-member");
      remountVisible(mount, renderDashboardSection(appState));
      setupDashboardListeners();
    });
  });

  mount.querySelectorAll("[data-trend]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.trendRange = btn.getAttribute("data-trend");
      remountVisible(mount, renderDashboardSection(appState));
      setupDashboardListeners();
    });
  });

  document.getElementById("ackAlertBtn")?.addEventListener("click", () => {
    const id = appState.activeMemberId;
    if (appState.acknowledgedIds.includes(id)) {
      appState.acknowledgedIds = appState.acknowledgedIds.filter((x) => x !== id);
    } else {
      appState.acknowledgedIds = [...appState.acknowledgedIds, id];
    }
    remountVisible(mount, renderDashboardSection(appState));
    setupDashboardListeners();
  });
}

function setupContactFormListeners() {
  const mount = document.getElementById("contactMount");
  if (!mount) return;

  mount.querySelectorAll("[data-enquiry-type]").forEach((pill) => {
    pill.addEventListener("click", () => {
      appState.selectedEnquiryType = pill.getAttribute("data-enquiry-type");
      mount.querySelectorAll("[data-enquiry-type]").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      const qtyInput = document.getElementById("contactQty");
      if (qtyInput) {
        if (appState.selectedEnquiryType === "Bulk Order" || appState.selectedEnquiryType === "Institutional Partnership") {
          if (Number(qtyInput.value) < 10) qtyInput.value = "20";
        } else {
          qtyInput.value = "1";
        }
      }
    });
  });

  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("contactFormStatus");
  const submitBtn = document.getElementById("contactSubmitBtn");

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusEl.innerHTML = "";

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      enquiryType: appState.selectedEnquiryType,
      selectedPackage: String(formData.get("selectedPackage") || ""),
      bandQuantity: Number(formData.get("bandQuantity") || 1),
      message: String(formData.get("message") || "").trim()
    };

    if (payload.name.length < 2 || !payload.email.includes("@") || payload.phone.length < 7 || payload.message.length < 5) {
      statusEl.innerHTML = `
        <div class="form-status form-status--error">
          Please fill in your name, valid email, phone number, and a brief message.
        </div>
      `;
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Submitting...</span>`;

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (response.status === 404 || response.status === 405) {
        statusEl.innerHTML = `
          <div class="form-status form-status--success">
            <strong>Enquiry Captured (Static Preview Mode)</strong><br/>
            Thank you for reaching out to Staywell. You are viewing the static frontend (such as GitHub Pages); run <code>python3 server.py</code> to store enquiries in the local SQLite database.
          </div>
        `;
        form.reset();
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to submit enquiry.");
      }

      statusEl.innerHTML = `
        <div class="form-status form-status--success">
          <strong>Enquiry Received (${data.referenceId})</strong><br/>
          ${data.message}
        </div>
      `;
      form.reset();
    } catch (err) {
      statusEl.innerHTML = `
        <div class="form-status form-status--error">
          ${err.message || "Could not reach the server. Please verify Staywell server is running."}
        </div>
      `;
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>Submit Enquiry</span>${iconSvg("send", "icon", 17)}`;
    }
  });
}

function setupScrollReveals() {
  const reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );

  reveals.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", renderPage);
