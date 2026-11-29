# Staywell — Smart Wearable Safety Band

**Tagline:** *Living alone, never alone.*

Staywell is a smart wearable safety band designed primarily for elderly people (60+) living alone or with limited supervision, providing proactive fall detection, heart-rate monitoring, and multi-channel caregiver emergency alerts.

---

## Key Highlights

- **Proactive Safety:** Automatic fall detection (accelerometer + gyroscope sensor fusion) and optical PPG heart-rate monitoring with no button to press.
- **Alerts That Don't Get Missed:** Multi-stage escalation from on-band vibration (with a short confirmation window to reduce false alarms) to caregiver app notifications, SMS, and automated calls.
- **Caregiver-Led Experience:** Simple onboarding and support designed for families, working professionals, NRIs, and eldercare homes.
- **Transparent Pricing Architecture:**
  - Individual Band Hardware: **₹1,799** (one-time)
  - Institutional Bulk Hardware: **₹1,499 / band** (one-time)
  - Optional Subscription: **₹99 / month** reference tier (*Smart Care*), with additional tiers configurable in `src/config/pricing.js`.

---

## Project Structure

```text
staywell/
├── index.html                  # SEO-friendly entry point
├── server.py                   # Python full-stack server + SQLite enquiry API
├── public/
│   └── images/                 # Product & lifestyle photography
└── src/
    ├── config/
    │   └── pricing.js          # Configurable hardware & subscription plans
    ├── data/
    │   └── content.js          # Structured website content
    ├── components/
    │   ├── icons.js            # Inline SVG icon set
    │   ├── sectionsTop.js      # Navbar, Hero, Problem, Solution, How It Works, Showcase
    │   └── sectionsBottom.js   # Pricing, Why Staywell, Audiences, Dashboard Demo, FAQ, Contact, Footer
    ├── styles/
    │   └── main.css            # Responsive design system & animations
    └── main.js                 # Interactive state, modals, dashboard & form handler
```

---

## Running Locally (Full-Stack with SQLite Contact Form)

Requires **Python 3.10+** (no Node.js or external package installation needed).

```bash
python3 server.py
```

Then open [http://127.0.0.1:8080](http://127.0.0.1:8080) in your browser.

### API Endpoints
- `GET /api/health` — Server health check
- `POST /api/enquiries` — Validates and saves contact / bulk / institutional enquiries into `data/staywell.db`
- `GET /api/enquiries` — Lists recent enquiry metadata

---

## Disclaimer

Staywell is a proactive safety and wellness monitoring solution and is **not** a certified medical device. It is not intended to diagnose, treat, cure, or prevent any medical condition or replace emergency medical services. Dashboard metrics and testimonial scenarios shown on the website are illustrative demonstrations.
