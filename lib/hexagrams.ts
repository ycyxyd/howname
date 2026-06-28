/**
 * Compatibility shim — re-exports from the Zhou Yi engine with legacy type aliases.
 */
export type { HexagramData as Hexagram } from "./zhouyi/hexagrams-data";
export { ALL_HEXAGRAMS as HEXAGRAMS, getHexagramById, getHexagramByBinary } from "./zhouyi/hexagrams-data";
export { FIVE_ELEMENTS } from "./zhouyi/trigrams";

// Legacy helper — randomly pick a hexagram
import { ALL_HEXAGRAMS } from "./zhouyi/hexagrams-data";
export function getRandomHexagram() {
  return ALL_HEXAGRAMS[Math.floor(Math.random() * ALL_HEXAGRAMS.length)];
}
