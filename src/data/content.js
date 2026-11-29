/**
 * Staywell Website Content & Structured Data
 * Strictly aligned with the Staywell Business Model Canvas and product guidelines.
 */

export const SITE_CONTENT = {
  brand: {
    name: "Staywell",
    tagline: "Living alone, never alone.",
    disclaimer:
      "Staywell is a proactive safety and wellness monitoring wearable designed to assist elderly users and caregivers. It is not a certified medical device and is not intended to diagnose, treat, cure, or prevent any medical condition, nor replace emergency medical services."
  },
  hero: {
    badge: "Smart Wearable Safety Band",
    heading: "Your Loved Ones Deserve Safety. Every Moment.",
    subheading:
      "Introducing Staywell – a smart wearable safety band that helps protect your loved ones through proactive fall detection, heart-rate monitoring, and instant emergency alerts.",
    primaryCta: "Explore Staywell",
    secondaryCta: "View Packages",
    floatingMetrics: [
      {
        id: "hr",
        label: "Heart-Rate Monitoring",
        value: "72 BPM",
        status: "Steady reading",
        tone: "teal"
      },
      {
        id: "fall",
        label: "Fall Detection",
        value: "Active",
        status: "Sensor fusion on",
        tone: "navy"
      },
      {
        id: "alert",
        label: "Emergency Alert",
        value: "Auto-Escalate",
        status: "Band · App · SMS · Call",
        tone: "orange"
      },
      {
        id: "caregiver",
        label: "Connected Caregiver",
        value: "Family Linked",
        status: "Alerts acknowledged",
        tone: "mint"
      }
    ]
  },
  problems: {
    eyebrow: "Why Staywell Exists",
    heading: "The Problem We’re Solving",
    subheading:
      "Across cities and towns, millions of seniors live independently while families balance work, distance, and constant worry. Everyday routines shouldn't carry silent risks.",
    items: [
      {
        id: "living-alone",
        number: "01",
        title: "Living Alone",
        description:
          "Many elderly people live alone while their children are working in different cities or countries.",
        icon: "homeHeart"
      },
      {
        id: "unexpected-falls",
        number: "02",
        title: "Unexpected Falls",
        description:
          "A fall can become dangerous when nobody is around to provide immediate assistance.",
        icon: "alertTriangle"
      },
      {
        id: "health-monitoring",
        number: "03",
        title: "Health Monitoring",
        description:
          "Families often have no convenient way to stay informed about their parents’ heart-rate trends.",
        icon: "activity"
      },
      {
        id: "delayed-response",
        number: "04",
        title: "Delayed Emergency Response",
        description:
          "When an emergency happens, family members may not know about it immediately.",
        icon: "clockAlert"
      }
    ]
  },
  solution: {
    eyebrow: "Meet Staywell",
    heading: "One Small Band. A Greater Sense of Security.",
    subheading:
      "Built for real households and seniors with limited smartphone comfort, Staywell monitors automatically with no button to press — turning silent moments into timely action.",
    features: [
      {
        title: "Automatic Fall Detection",
        description:
          "Detects potential falls using motion sensors (accelerometer and gyroscope) paired with intelligent sensor-fusion algorithms.",
        icon: "shieldCheck",
        accent: "teal"
      },
      {
        title: "Heart-Rate Monitoring",
        description:
          "Tracks heart-rate information through an optical PPG sensor and helps identify unusual readings early.",
        icon: "heartPulse",
        accent: "orange"
      },
      {
        title: "Smart Emergency Alerts",
        description:
          "Automatically triggers alerts when abnormal activity or potential emergencies are detected — with no button to press.",
        icon: "bellRing",
        accent: "navy"
      },
      {
        title: "Vibration Alerts",
        description:
          "The band vibrates first to notify the wearer during a brief confirmation window, helping reduce false alarms.",
        icon: "vibrate",
        accent: "teal"
      },
      {
        title: "App Notifications",
        description:
          "Sends immediate notifications to connected caregivers so family members stay aware wherever they live.",
        icon: "smartphone",
        accent: "orange"
      },
      {
        title: "SMS and Automated Calls",
        description:
          "Escalates unacknowledged alerts through SMS and automated voice calls so critical moments do not get missed.",
        icon: "phoneCall",
        accent: "navy"
      },
      {
        title: "Caregiver Monitoring",
        description:
          "Allows family members to track alert acknowledgements and review heart-rate trends from one place.",
        icon: "users",
        accent: "teal"
      },
      {
        title: "Long Battery Life",
        description:
          "Low-power hardware design built for convenient everyday wearing without constant charging interruptions.",
        icon: "batteryCharging",
        accent: "orange"
      },
      {
        title: "Senior-Friendly Design",
        description:
          "Lightweight, comfortable strap with simple everyday use and caregiver-led onboarding.",
        icon: "smile",
        accent: "navy"
      }
    ]
  },
  howItWorks: {
    eyebrow: "Escalation Logic",
    heading: "How Staywell Works",
    subheading:
      "Four calm, intelligent steps designed so alerts never get missed — while keeping false alarms low.",
    steps: [
      {
        step: "Step 1",
        title: "Wear the Band",
        description:
          "The elderly user wears the Staywell safety band comfortably every day. A family caregiver handles initial setup and onboarding.",
        detail: "Caregiver-led setup · Zero technical friction for seniors",
        icon: "watch"
      },
      {
        step: "Step 2",
        title: "Smart Monitoring",
        description:
          "The band monitors movement and heart-rate information quietly using low-power motion and optical sensors.",
        detail: "PPG heart-rate sensor + accelerometer & gyroscope",
        icon: "activity"
      },
      {
        step: "Step 3",
        title: "Intelligent Detection",
        description:
          "The system detects potential falls or unusual heart-rate readings using sensor fusion and confirmation alert logic.",
        detail: "Short confirmation window reduces everyday false alarms",
        icon: "cpu"
      },
      {
        step: "Step 4",
        title: "Emergency Notification",
        description:
          "The band vibrates first, followed by app notifications, SMS, and automated calls when required until a caregiver acknowledges.",
        detail: "Band Vibration → App Push → SMS → Automated Call",
        icon: "send"
      }
    ]
  },
  showcase: {
    eyebrow: "Product Showcase",
    heading: "Thoughtful Hardware Meets Clear Caregiver Intelligence",
    subheading:
      "Designed to feel reassuring on the wrist and effortless on the phone — built around dependable off-the-shelf sensor modules and thoughtful engineering.",
    specs: [
      {
        label: "Motion Sensing",
        value: "Accelerometer + Gyroscope sensor fusion"
      },
      {
        label: "Heart-Rate Sensing",
        value: "Optical PPG heart-rate monitoring"
      },
      {
        label: "Power Architecture",
        value: "Low-power MCU for extended daily wear"
      },
      {
        label: "On-Wrist Feedback",
        value: "Tactile vibration motor + confirmation window"
      },
      {
        label: "Caregiver Loop",
        value: "App alerts, SMS, automated calls & acknowledgement"
      }
    ]
  },
  whyChoose: {
    eyebrow: "Built for Real Families",
    heading: "Why Choose Staywell?",
    subheading:
      "Most wearables are either expensive lifestyle watches or complicated apps seniors rarely use. Staywell bridges safety, simplicity, and affordability.",
    reasons: [
      {
        title: "Affordable Safety Solution",
        description:
          "Priced thoughtfully for Tier-2 and Tier-3 households (₹1,799 per band) where existing safety wearables cost too much.",
        icon: "wallet"
      },
      {
        title: "Proactive Fall Detection",
        description:
          "Monitors automatically with no button to press, helping protect seniors even if they are unable to reach a phone.",
        icon: "shield"
      },
      {
        title: "Reduced False Alarms",
        description:
          "Accelerometer and gyroscope sensor fusion combined with a short confirmation window filters out routine movements.",
        icon: "sliders"
      },
      {
        title: "Easy for Elderly Users",
        description:
          "No complex menus or constant smartphone interaction required from parents; setup and support are caregiver-led.",
        icon: "sparkles"
      },
      {
        title: "Multi-Channel Escalation",
        description:
          "Band vibration, app notifications, SMS, and automated calls work in sequence so urgent alerts are never ignored.",
        icon: "layers"
      },
      {
        title: "Peace of Mind for Families",
        description:
          "An alert acknowledgement loop confirms who is responding, alongside easy-to-read heart-rate trend reports.",
        icon: "heartHandshake"
      },
      {
        title: "Families & Eldercare Homes",
        description:
          "Equally suited for individual households, NRI families supporting parents remotely, and eldercare institutions.",
        icon: "building"
      }
    ]
  },
  audiences: {
    eyebrow: "Who Is Staywell For?",
    heading: "Designed Around Every Circle of Care",
    subheading:
      "Whether your parents live in another city, you want independent living at home, or you manage an eldercare residence.",
    cards: [
      {
        id: "families",
        title: "For Families",
        quote: "“Stay connected to your parents, even when distance keeps you apart.”",
        description:
          "Built for adult children (ages 30–55), working professionals, and NRIs who want remote ordering, caregiver-led setup, heart-rate trends, and clear alert acknowledgements.",
        image: "./public/images/family-connected.jpg",
        imageAlt: "Adult child checking a parent's Staywell caregiver app updates from home",
        points: [
          "Order online & set up remotely for parents",
          "Multi-channel escalation so you never miss an alert",
          "Simple WhatsApp and call support"
        ]
      },
      {
        id: "elderly",
        title: "For Elderly People",
        quote: "“Enjoy independence with an added layer of everyday safety.”",
        description:
          "Created for seniors (60+) living alone or with limited supervision who prefer comfort and dignity without needing to operate complicated apps.",
        image: "./public/images/elderly-independent.jpg",
        imageAlt: "Smiling elderly Indian woman enjoying tea at home wearing the Staywell band",
        points: [
          "Comfortable, lightweight everyday band",
          "No button to press during a fall",
          "Gentle vibration reminder before escalating"
        ]
      },
      {
        id: "institutions",
        title: "For Elderly Care Homes",
        quote: "“Monitor multiple residents through a centralized caregiver solution.”",
        description:
          "Empower old-age homes and assisted-living staff to monitor multiple residents at once with institutional bulk pricing at ₹1,499 per band.",
        image: "./public/images/band-wrist-alt.jpg",
        imageAlt: "Staywell smart wearable safety band worn comfortably by an eldercare resident",
        points: [
          "Institutional bulk hardware pricing (₹1,499/band)",
          "Centralized alert visibility & acknowledgement",
          "Faster response across rooms and shifts"
        ]
      }
    ]
  },
  dashboardDemo: {
    eyebrow: "Caregiver Dashboard Preview",
    heading: "Clear Visibility When It Matters Most",
    subheading:
      "An illustrative preview of how families and caregivers see heart-rate trends, band status, and alert acknowledgements in one calm interface.",
    badge: "Sample UI Demonstration · Illustrative Data Only",
    members: [
      {
        id: "kavita",
        name: "Kavita Sharma",
        relation: "Mother · Age 72 · Jaipur",
        bandStatus: "Band Connected · Battery 84%",
        currentHr: 74,
        hrRange: "Resting range: 64–78 BPM",
        alertState: "alert", // active sample alert user can acknowledge!
        alertTitle: "Unusual Motion / Possible Fall Detected",
        alertDetail: "Band vibrated (15s window) · App & SMS alert sent at 10:42 AM",
        trend24h: [68, 66, 65, 69, 72, 75, 73, 71, 74, 78, 76, 74],
        trend7d: [71, 70, 73, 72, 74, 71, 74],
        activities: [
          { time: "10:42 AM", text: "Escalation triggered: Band vibration → App notification", status: "warning" },
          { time: "08:15 AM", text: "Morning walk activity logged · Steady heart rate", status: "normal" },
          { time: "06:40 AM", text: "Band worn · Night sleep resting average 66 BPM", status: "normal" }
        ]
      },
      {
        id: "ramesh",
        name: "Ramesh Nair",
        relation: "Father · Age 69 · Kochi",
        bandStatus: "Band Connected · Battery 91%",
        currentHr: 69,
        hrRange: "Resting range: 62–75 BPM",
        alertState: "clear",
        alertTitle: "All Clear · Normal Activity",
        alertDetail: "No falls or unusual heart-rate spikes detected today",
        trend24h: [64, 63, 62, 65, 68, 70, 72, 71, 69, 68, 70, 69],
        trend7d: [68, 69, 67, 70, 68, 69, 69],
        activities: [
          { time: "11:05 AM", text: "Resting heart rate normal at 69 BPM", status: "normal" },
          { time: "07:30 AM", text: "Routine morning reading synced to caregiver app", status: "normal" },
          { time: "Yesterday", text: "Weekly heart-rate trend report generated", status: "normal" }
        ]
      }
    ]
  },
  testimonials: {
    eyebrow: "Use-Case Stories",
    heading: "What Families Say About Staywell",
    subheading:
      "The scenarios below illustrate how Staywell is designed to support families, seniors, and eldercare teams. These are sample demonstration stories, not verified customer reviews.",
    label: "Sample Scenario · Demo Only",
    items: [
      {
        persona: "Ananya R. · Working Professional (Bengaluru / NRI Family)",
        context: "Sample Family Scenario — Parents in Indore",
        quote:
          "“Knowing my mother doesn't have to unlock a phone or press a tiny button if she slips gives our whole family relief. The alert escalation and acknowledgement loop means my brother and I immediately know who is checking in.”",
        tag: "Smart Care · Remote Family"
      },
      {
        persona: "Mohan Lal · Senior Living Independently (Age 71)",
        context: "Sample Wearer Scenario — Tier-2 Household",
        quote:
          "“My son set it up in ten minutes, and I simply wear it like a comfortable watch. If it senses a sudden jolt, it gently vibrates first so I can tap off false alarms without worrying my children unnecessarily.”",
        tag: "Basic / Smart Care · Easy Wear"
      },
      {
        persona: "Seva Care Residence · Eldercare Coordinator",
        context: "Sample Institutional Scenario — 20-Resident Home",
        quote:
          "“Having an affordable band across our residents lets our care staff watch heart-rate patterns and respond quickly to fall alerts from one dashboard instead of relying solely on manual rounds.”",
        tag: "Institutional Bulk · ₹1,499/band"
      }
    ]
  },
  faqs: [
    {
      question: "What is Staywell?",
      answer:
        "Staywell is a smart wearable safety band designed primarily for elderly people (60+) living alone or with limited supervision. It combines automatic fall detection, heart-rate monitoring, and multi-step emergency alerts to give both seniors and their families everyday peace of mind."
    },
    {
      question: "Who can use the Staywell safety band?",
      answer:
        "Staywell is built for elderly individuals living alone, seniors needing everyday heart-rate monitoring, working professionals and NRI children looking out for parents remotely, as well as old-age homes and eldercare providers monitoring multiple residents."
    },
    {
      question: "How does fall detection work?",
      answer:
        "The band uses an accelerometer and gyroscope paired with sensor-fusion algorithms to detect sudden fall patterns. When a potential fall is detected, the band triggers a short confirmation window and vibrates first, helping reduce false alarms before escalating to caregivers."
    },
    {
      question: "How do emergency alerts reach family members?",
      answer:
        "Staywell uses a multi-channel escalation chain so urgent alerts are not missed: first the band vibrates on the wearer's wrist, then sends an app notification to connected caregivers, followed by SMS alerts and automated emergency calls when required until acknowledged."
    },
    {
      question: "Does the band require a smartphone?",
      answer:
        "Staywell is designed with caregiver-led setup because many seniors have limited smartphone comfort. A family member handles onboarding and monitors alerts via the caregiver app, keeping everyday operation effortless for the elderly wearer."
    },
    {
      question: "What is included in the subscription?",
      answer:
        "The Staywell band hardware (₹1,799 individual or ₹1,499 institutional bulk) works as a one-time purchase with basic on-band safety features. The optional subscription (reference rate ₹99/month for Smart Care) covers cloud alerts, caregiver app notifications, SMS/call credits, and heart-rate trend reports."
    },
    {
      question: "Can multiple family members receive alerts?",
      answer:
        "Yes. Connected caregivers receive alerts and can use the acknowledgement system so everyone in the family or care circle knows who has responded and that help is on the way."
    },
    {
      question: "Can eldercare homes use Staywell?",
      answer:
        "Yes. Staywell offers institutional bulk hardware pricing at ₹1,499 per band and a centralized caregiver monitoring workflow tailored for old-age homes and eldercare providers watching over multiple residents."
    }
  ]
};
