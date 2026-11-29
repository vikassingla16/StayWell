/**
 * Staywell Configurable Pricing & Package Definitions
 * Hardware prices and reference subscription match the Staywell Business Model Canvas:
 * - Individual band hardware: ₹1,799 (one-time)
 * - Institutional bulk hardware: ₹1,499 per band (one-time)
 * - Reference optional subscription: ₹99/month
 * Additional package subscription prices are intentionally configurable here
 * rather than inventing unconfirmed pricing.
 */
export const PRICING_CONFIG = {
  currencySymbol: "₹",
  hardware: {
    individual: {
      price: 1799,
      label: "Individual Safety Band",
      unitLabel: "one-time per band",
      note: "Includes Staywell band, magnetic charger, and caregiver-led setup guide."
    },
    institutional: {
      price: 1499,
      label: "Institutional Bulk Band",
      unitLabel: "one-time per band (bulk orders)",
      minUnits: 10,
      note: "Designed for old-age homes, assisted living, and eldercare providers."
    }
  },
  billing: {
    // Annual billing multiplier (e.g. 10 = 2 months free, or 12 = standard 12x monthly)
    // Configurable without changing UI components.
    yearlyMonthsEquivalent: 10,
    yearlyNote: "Annual billing option (2 months equivalent waived — configurable for pilot)"
  },
  packages: [
    {
      id: "basic",
      name: "Basic",
      badge: null,
      tagline: "Essential on-wrist protection with zero recurring fees",
      monthlySubscriptionPrice: 0, // Included / ₹0 recurring
      isSubscriptionOptional: false,
      priceDisplayMode: "included", // 'included' | 'fixed' | 'configurable'
      configurableLabel: "₹0 / month",
      hardwareNote: "Requires one-time Staywell band purchase (₹1,799 individual / ₹1,499 bulk)",
      ctaLabel: "Get Started with Basic",
      highlighted: false,
      features: [
        "Staywell smart safety band",
        "Basic heart-rate monitoring",
        "Automatic fall detection",
        "Band vibration alerts",
        "Basic caregiver connectivity"
      ]
    },
    {
      id: "smart-care",
      name: "Smart Care",
      badge: "Most Popular",
      tagline: "Complete family peace of mind with escalating alerts & trends",
      monthlySubscriptionPrice: 99, // Reference price from Business Model Canvas
      isSubscriptionOptional: true,
      priceDisplayMode: "fixed",
      configurableLabel: "Reference plan",
      hardwareNote: "Plus one-time band purchase (₹1,799 individual / ₹1,499 bulk)",
      ctaLabel: "Choose Smart Care",
      highlighted: true,
      features: [
        "Everything in Basic",
        "Caregiver app notifications",
        "SMS alerts to family contacts",
        "Heart-rate trend reports",
        "Alert acknowledgement system"
      ]
    },
    {
      id: "premium-care",
      name: "Premium Care",
      badge: "Full Escalation",
      tagline: "Automated voice calls, multi-caregiver & institutional readiness",
      // Set to null by default so unconfirmed pilot tier remains configurable
      // Update numeric value here when final pilot pricing is confirmed
      monthlySubscriptionPrice: null,
      isSubscriptionOptional: true,
      priceDisplayMode: "configurable",
      configurableLabel: "Configurable / Pilot Tier",
      hardwareNote: "Plus one-time band purchase (₹1,799 individual / ₹1,499 bulk)",
      ctaLabel: "Enquire for Premium Care",
      highlighted: false,
      features: [
        "Everything in Smart Care",
        "Automated emergency calls",
        "Advanced caregiver monitoring",
        "Enhanced alert management",
        "Priority customer support"
      ]
    }
  ],
  comparisonRows: [
    {
      feature: "Staywell Smart Safety Band (Hardware)",
      basic: "₹1,799 one-time (₹1,499 bulk)",
      smartCare: "₹1,799 one-time (₹1,499 bulk)",
      premiumCare: "₹1,799 one-time (₹1,499 bulk)"
    },
    {
      feature: "Automatic Fall Detection (Sensor Fusion)",
      basic: true,
      smartCare: true,
      premiumCare: true
    },
    {
      feature: "Heart-Rate Monitoring (PPG Sensor)",
      basic: "Basic readings",
      smartCare: "Monitoring + Trend Reports",
      premiumCare: "Monitoring + Trend Reports"
    },
    {
      feature: "On-Band Vibration Alerts",
      basic: true,
      smartCare: true,
      premiumCare: true
    },
    {
      feature: "Caregiver Connectivity",
      basic: "Basic",
      smartCare: "App Notifications",
      premiumCare: "Advanced Multi-Caregiver"
    },
    {
      feature: "SMS Emergency Alerts",
      basic: false,
      smartCare: true,
      premiumCare: true
    },
    {
      feature: "Alert Acknowledgement Loop",
      basic: false,
      smartCare: true,
      premiumCare: true
    },
    {
      feature: "Automated Emergency Voice Calls",
      basic: false,
      smartCare: false,
      premiumCare: true
    },
    {
      feature: "Enhanced Alert Management & Priority Support",
      basic: false,
      smartCare: false,
      premiumCare: true
    }
  ]
};
