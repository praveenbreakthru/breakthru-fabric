export const NAV_LINKS = [
  { name: 'Stories', id: 'stories', subtitle: "Real impact, real drama." },
  { name: 'Services', id: 'services', subtitle: "What we actually do." },
  { name: 'Industries', id: 'industries', subtitle: "Where we play." },
  { name: 'Ecosystem', id: 'ecosystem', subtitle: "Our squad." },
  { name: 'About', id: 'about', subtitle: "The philosophy." },
  { name: 'Careers', id: 'careers', subtitle: "Join the fabric." },
];

export const PARTNERS = [
  { name: 'Snowflake', color: 'text-blue-400' },
  { name: 'Google Cloud', color: 'text-red-400' },
  { name: 'NVIDIA', color: 'text-green-500' },
  { name: 'Mahat.ai', color: 'text-purple-500' },
];

export const STORIES_DATA = {
  finance: {
    title: "Financial Services",
    tagline: "The Neo-Bank Heist",
    image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=1600&q=80", 
    sections: {
      depth: {
        title: "The Context",
        text: "Legacy banks are like fortresses built on quicksand. We walked into a landscape where opening an account took 3 days and compliance was a paper trail. The domain challenge wasn't just 'going digital'—it was rewriting the genetic code of money movement without breaking the vault."
      },
      tech: {
        title: "The Tech",
        text: "We didn't just patch APIs. We built a parallel core. Using Event-Driven Architecture (Kafka) for real-time ledgers and a Micro-frontend architecture to decouple the UI from the monolith. We deployed biometric auth that feels like magic, not security.",
        tags: ["Kafka", "React Native", "Spring Boot", "AWS Lambda"]
      },
      ownership: {
        title: "The Grind",
        text: "Our squads didn't just submit code PRs. We owned the P&L of the latency. When the auth service jittered at 2 AM, our engineers were already fixing it before the alarm rang. We embedded into their risk teams, arguing about liquidity models until we automated them."
      },
      outcomes: {
        title: "The Breakthru",
        stats: [
          { val: "2.5x", label: "User Acquisition" },
          { val: "40ms", label: "Transaction Latency" },
          { val: "$0", label: "Fraud Loss (Q4)" }
        ]
      }
    }
  },
  manufacturing: {
    title: "Manufacturing",
    tagline: "Ghost in the Machine",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=80", 
    sections: {
      depth: {
        title: "The Context",
        text: "Factories are loud, dirty, and surprisingly disconnected. Machines worth millions were 'dumb'—generating data that vanished into thin air. The shop floor manager was running a 24/7 operation on gut feeling and a clipboard."
      },
      tech: {
        title: "The Tech",
        text: "We wired the nervous system. IoT sensors on every vibration point, fed into a Digital Twin on Azure. We used Computer Vision to spot defects faster than the human eye, and Edge AI to make decisions without round-tripping to the cloud.",
        tags: ["Azure IoT", "TensorFlow", "Edge Computing", "5G"]
      },
      ownership: {
        title: "The Grind",
        text: "You can't code this from a coffee shop. We wore hard hats. We learned the difference between OEE and TEEP. We sat with operators to understand why they hated the old HMI, and built one they actually loved using."
      },
      outcomes: {
        title: "The Breakthru",
        stats: [
          { val: "40%", label: "Efficiency Gain" },
          { val: "Zero", label: "Unplanned Downtime" },
          { val: "100%", label: "Traceability" }
        ]
      }
    }
  },
  telecom: {
    title: "Telecom",
    tagline: "Signal vs. Noise",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80", 
    sections: {
      depth: {
        title: "The Context",
        text: "Tower downtime costs millions per minute. The old way? Wait for a customer to scream, then roll a truck. We needed to shift from 'Repair' to 'Predict'. The network needed to heal itself."
      },
      tech: {
        title: "The Tech",
        text: "We built TRAMS (Total Remote Asset Management System). An AI brain that ingests weather data, power fluctuations, and signal patterns. It predicts failures 48 hours in advance and dispatches drones for visual inspection.",
        tags: ["Python AI/ML", "Drone API", "LoRaWAN", "Big Data"]
      },
      ownership: {
        title: "The Grind",
        text: "We managed 40,000 assets virtually. Our team wasn't just IT support; we were the nerve center of national connectivity. We took ownership of the uptime metric as if it were our own heartbeat."
      },
      outcomes: {
        title: "The Breakthru",
        stats: [
          { val: "99.99%", label: "Network Uptime" },
          { val: "-30%", label: "Truck Rolls" },
          { val: "Real-time", label: "Visibility" }
        ]
      }
    }
  }
};
