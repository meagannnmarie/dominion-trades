// ---------------------------------------------------------------------------
// SITE CONFIG — single source of truth for editable copy, stats, and links.
// Anything marked PLACEHOLDER should be reviewed and replaced with real,
// verifiable information before launch. Do not publish invented statistics,
// results, or testimonials — swap these tokens for real data as it exists.
// ---------------------------------------------------------------------------

export const site = {
  name: "Dominion Trades",
  tagline: "Elevate Your Trading. Master Your Future.",
  whopUrl: "https://whop.com/welcome-to-the-dominion",
  bookingUrl: "https://calendly.com/emondfranklin/new-meeting",
  social: {
    discord: "https://whop.com/welcome-to-the-dominion",
    instagram: "https://www.instagram.com/emondstaa",
    tiktok: "https://www.tiktok.com/@therealeducatedmaniac",
    x: "#", // PLACEHOLDER
  },
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Membership", href: "#paths" },
  { label: "Private Class", href: "#paths" },
  { label: "Results", href: "#results" },
  { label: "FAQ", href: "#faq" },
];

export const heroFeaturePills = [
  "Live Trade Alerts",
  "Daily Watchlists",
  "Live Trading Sessions",
  "Private Discord Community",
  "Personalized Coaching",
];

// PLACEHOLDER trust row — replace avatar images and copy with real member
// photos/quotes once available. No invented member counts or ratings.
export const trustRow = {
  quote: "Joining Dominion completely changed the way I trade. I stopped gambling on setups and finally learned to trade with discipline and confidence. The live sessions and mentorship are worth every penny.",
  name: "Michael R.",
  role: "Dominion Member",
};

export const paths = [
  {
    id: "membership",
    label: "Membership",
    icon: "Users",
    accent: "emerald" as const,
    title: "Membership",
    subtitle: "Perfect for traders wanting ongoing education.",
    features: [
      "Live Alerts",
      "Watchlists",
      "Discord",
      "Market Sessions",
      "Education Library",
      "Community Support",
    ],
    cta: "Join Community",
    ctaHref: "whop" as const,
    featured: false,
  },
  {
    id: "coaching",
    label: "3-Hour Private Trading Class",
    icon: "Crown",
    accent: "gold" as const,
    title: "3-Hour Private Trading Class",
    subtitle: "Personal coaching with Emond.",
    features: [
      "Private Zoom Sessions",
      "Personal Trading Plan",
      "Trade Reviews",
      "Risk Management",
      "Mindset Coaching",
      "Flexible Scheduling",
    ],
    cta: "Book Your 3-Hour Class",
    ctaHref: "booking" as const,
    featured: true,
  },
  {
    id: "courses",
    label: "Trading Courses",
    icon: "BookOpen",
    accent: "slate" as const,
    title: "Courses",
    subtitle: "Coming Soon",
    features: [
      "Options Fundamentals",
      "Technical Analysis",
      "Trading Psychology",
      "Advanced Strategies",
      "Lifetime Access",
    ],
    cta: "Coming Soon",
    ctaHref: "disabled" as const,
    featured: false,
  },
];

export const whyDominion = [
  {
    icon: "ShieldCheck",
    title: "Professional Strategies",
    desc: "Real strategies built on price action and volume, tested across market conditions.",
  },
  {
    icon: "Target",
    title: "Live Guidance",
    desc: "Watch trades called in real time and learn the reasoning behind every decision.",
  },
  {
    icon: "Users",
    title: "Supportive Community",
    desc: "Surround yourself with serious, like-minded traders focused on growth.",
  },
  {
    icon: "TrendingUp",
    title: "Risk Management",
    desc: "Learn to protect capital first — consistency starts with disciplined risk.",
  },
  {
    icon: "LineChart",
    title: "Consistency",
    desc: "Built for long-term growth, not get-rich-quick hype.",
  },
];

export const meetEmond = {
  eyebrow: "Meet Emond",
  headlineLines: ["Trader.", "Mentor.", "Leader."],
  bio: [
    "Trading isn't just about making money—it's about creating freedom.",
    "For over 10 years, Emond has dedicated his career to helping traders build the knowledge, discipline, and confidence needed to succeed in today's markets. His coaching goes far beyond teaching entries and exits—it's about developing a repeatable process built on price action, risk management, patience, and consistency.",
    "Through more than 5,000 live trading sessions and by personally mentoring over 300 traders, Emond has helped members transform not only their trading, but their lives. Many have gone on to create additional income, work from home, spend more time with their families, and build the freedom that comes from mastering a valuable skill.",
    "Whether you're taking your very first trade or looking to refine an established strategy, Dominion Trades provides real education, live mentorship, and a community committed to helping every member become a more disciplined, confident, and self-sufficient trader.",
  ],
  stats: [
    { value: "10+", label: "Years of Market Experience" },
    { value: "300+", label: "Traders Mentored" },
    { value: "5,000+", label: "Live Trading Sessions" },
  ],
};

export const memberBenefits = [
  { icon: "Bell", title: "Trade Alerts" },
  { icon: "ListChecks", title: "Daily Watchlists" },
  { icon: "MessageSquare", title: "Discord Access" },
  { icon: "FileText", title: "Market Recaps" },
  { icon: "Library", title: "Education Library" },
  { icon: "UserCheck", title: "Private Coaching" },
  { icon: "Brain", title: "Trading Psychology" },
  { icon: "HeartHandshake", title: "Community Support" },
];

// PLACEHOLDER testimonials — swap in real, permissioned member quotes and
// screenshots before launch.
export const testimonials = [
  {
    quote: "Add a real member testimonial here once collected.",
    name: "Member name",
    context: "Membership · placeholder",
    kind: "text" as const,
  },
  {
    quote: "Add a real member testimonial here once collected.",
    name: "Member name",
    context: "1-on-1 Coaching · placeholder",
    kind: "text" as const,
  },
  {
    quote: "Add a real member testimonial here once collected.",
    name: "Member name",
    context: "Membership · placeholder",
    kind: "screenshot" as const,
  },
];

export const faqs = [
  {
    q: "Is Dominion beginner friendly?",
    a: "Absolutely. Whether you're placing your first trade or already have experience, Dominion is designed to meet you where you are. Every lesson builds on the last, giving you a clear roadmap instead of leaving you to figure it out alone. Our goal is to help you become a confident, disciplined trader—not just someone chasing the next trade.",
  },
  {
    q: "What happens after I join?",
    a: "You'll receive access to the Dominion Discord community where you'll find live market discussions, educational resources, watchlists, trade ideas, and direct mentorship. New members receive everything needed to get started immediately.",
  },
  {
    q: "How does coaching work?",
    a: "Coaching is built around real market conditions—not theory. Members learn directly from live market sessions, detailed trade breakdowns, and personalized guidance based on actual price action. The goal is to teach you how to think like a trader so you can become consistently profitable on your own.",
  },
  {
    q: "What makes Dominion different?",
    a: "Dominion isn't about selling alerts or promising overnight success. It's built around education, discipline, and repeatable trading systems that members can use for years. With over 10 years of trading experience, 300+ traders mentored, and more than 5,000 live sessions, our focus is creating independent traders—not lifelong followers.",
  },
  {
    q: "How quickly do I get access?",
    a: "Immediately. As soon as your membership is confirmed, you'll receive access instructions for the Discord community and member resources so you can begin learning right away.",
  },
];
