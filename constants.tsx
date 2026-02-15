import { PricingTier } from './types';

export const SHEET_URL = "https://docs.google.com/spreadsheets/d/1E-enSMnsPnKbikOtPeWwzrB7rdNmJfzJXG_-F7r-NQg/edit?usp=sharing";

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Starter",
    price: "$29",
    description: "For individual professionals.",
    features: [
      "Slack-native integration",
      "Daily high-signal idea resurfacing",
      "Insight sharpening",
      "Optional LinkedIn-ready drafts",
      "Persistent workspace context"
    ],
    cta: "Request Access",
    highlight: false
  },
  {
    name: "Pro",
    price: "$99",
    description: "For founders serious about building authority.",
    features: [
      "Everything in Starter, plus:",
      "Deeper idea refinement",
      "Long-form expansion options",
      "Priority processing",
      "Early access to new features"
    ],
    cta: "Request Access",
    highlight: true
  }
];
