// The choices the demo page and the builder page both offer.
import { CALENDAR_PRESETS, calendarPresetOf } from "../src/index.ts";

export const TURNS = [0, -8, 8, -15];
export const TURN_BUTTONS = TURNS.map((t) => [String(t), t === 0 ? "0°" : `${t > 0 ? "+" : "−"}${Math.abs(t)}°`] as const);

/** A preset's look as the pages keep it in their address. */
export function presetSettings(name: string): { housing: string; rings: string; turn: string } {
  const p = CALENDAR_PRESETS[calendarPresetOf(name)!] as { housing?: string; rings?: boolean; turn?: number };
  return { housing: p.housing ?? "square", rings: p.rings ? "1" : "0", turn: String(p.turn ?? 0) };
}
