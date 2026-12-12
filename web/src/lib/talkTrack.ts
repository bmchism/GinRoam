import type { Bottle } from "../types";

// Generates a host talk-track + a step-by-step sensory ritual from a bottle, so
// the host has something fun to say and the room has a guided ritual to follow.

export function hostScript(b: Bottle, pour: number, total: number): string[] {
  const lines: string[] = [];
  const style = b.style ?? b.expression;
  lines.push(
    `Pour ${pour} of ${total} — this is ${b.name}, from ${b.region}, at ${b.abv}% ABV. Style: ${style}.`
  );
  if (b.story) lines.push(b.story);
  const nose = b.aromas.slice(0, 3).join(", ");
  const palate = b.flavors.slice(0, 3).join(", ");
  if (nose) lines.push(`On the nose, hunt for ${nose}. On the palate, look for ${palate}.`);
  lines.push(`Pour about an ounce each, neat. Don't rush it — let's taste together.`);
  return lines;
}

export interface RitualStep {
  key: string;
  emoji: string;
  title: string;
  say: string;
  hunt?: string[];
}

export function ritualSteps(b: Bottle): RitualStep[] {
  return [
    { key: "look", emoji: "👁️", title: "Appearance", say: "Hold the glass to the light. Most gin is clear. Any color hints at time in a cask, or added fruit." },
    { key: "swirl", emoji: "🌀", title: "Legs", say: "Give it a gentle swirl and watch the legs slide down. Thicker, slower legs hint at body and strength." },
    { key: "smell", emoji: "👃", title: "Nose", say: "Hold the glass below your chin, mouth slightly open, then slowly raise it. Can you find these?", hunt: b.aromas.slice(0, 5) },
    { key: "sip", emoji: "👅", title: "Palate", say: "Take a small sip and let it coat your whole mouth — juniper first, then citrus, spice and floral notes.", hunt: b.flavors.slice(0, 5) },
    { key: "finish", emoji: "⏱️", title: "Finish", say: "Now wait. How long does the flavor linger — short and clean, or long and complex?" },
  ];
}
