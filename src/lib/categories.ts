/**
 * Regla única de categorías de muebles.
 *
 * La usan el editor de inventario, la limpieza masiva y el import de Airtable.
 * Antes cada uno tenía su propio mapa (el editor guardaba "Salas" y el import
 * "Sala"), y por eso el inventario mostraba categorías duplicadas.
 * Convención: nombre en plural, con mayúscula inicial.
 */
const CATEGORY_ALIASES: Record<string, string> = {
  sala: "Salas",
  salas: "Salas",
  cama: "Camas",
  camas: "Camas",
  comedor: "Comedores",
  comedores: "Comedores",
  "cubre cama": "Cubrecamas",
  cubrecama: "Cubrecamas",
  cubrecamas: "Cubrecamas",
  "set de cubrecama": "Set de Cubrecama",
  recamara: "Recámara",
  recámara: "Recámara",
  "línea hotelier": "Edredón",
  "linea hotelier": "Edredón",
};

export function normalizeCategory(raw: unknown): string | null {
  const value = typeof raw === "object" && raw !== null ? (raw as { name?: unknown }).name : raw;
  if (typeof value !== "string") return null;
  const cleaned = value.replace(/\s+/g, " ").trim();
  if (!cleaned) return null;

  const alias = CATEGORY_ALIASES[cleaned.toLowerCase()];
  if (alias) return alias;

  const lower = cleaned.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}
