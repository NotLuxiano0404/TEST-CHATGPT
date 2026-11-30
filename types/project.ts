/**
 * Contratos TypeScript para los datos de TEST-CHATGPT.
 * Este archivo documenta y valida las estructuras compartidas por los módulos.
 */

export type IdeaCategory =
  | "organización"
  | "personalización"
  | "accesibilidad"
  | "información"
  | "privacidad"
  | "exploración"
  | "ayuda"
  | "comunidad"
  | "estadísticas"
  | "navegación";

export interface IdeaCard {
  readonly number: number;
  readonly category: IdeaCategory;
  readonly title: string;
  readonly description: string;
  readonly saved: boolean;
}

export interface FeatureDefinition {
  readonly id: string;
  readonly name: string;
  readonly storage: string;
}

export interface FeatureManifest {
  readonly version: number;
  readonly features: readonly FeatureDefinition[];
}

export interface GlossaryEntry {
  readonly term: string;
  readonly definition: string;
}

export interface GlossaryDocument {
  readonly version: number;
  readonly terms: readonly GlossaryEntry[];
}

export interface TaskRecord {
  readonly id: string;
  readonly title: string;
  readonly done: boolean;
  readonly created: string;
}

export interface NotebookRecord {
  readonly id: string;
  readonly title: string;
  readonly text: string;
}

export interface ReadingBookmark {
  readonly id: string;
  readonly name: string;
  readonly y: number;
  readonly date: string;
}

export interface ToolBackup {
  readonly format: "test-chatgpt-tools-backup";
  readonly version: 1;
  readonly created: string;
  readonly data: {
    readonly "test-chatgpt-v2-tasks"?: readonly TaskRecord[];
    readonly "test-chatgpt-v2-books"?: readonly NotebookRecord[];
    readonly "test-chatgpt-v2-active"?: string;
    readonly "test-chatgpt-v2-theme"?: "rosa" | "azul" | "menta" | "ámbar";
    readonly "test-chatgpt-v2-searches"?: readonly string[];
    readonly "test-chatgpt-v2-marks"?: readonly ReadingBookmark[];
  };
}

export type ValidationResult =
  | { readonly valid: true; readonly errors: readonly [] }
  | { readonly valid: false; readonly errors: readonly string[] };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const hasText = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

export function validateFeatureManifest(value: unknown): ValidationResult {
  if (!isRecord(value) || !Array.isArray(value.features)) {
    return { valid: false, errors: ["el inventario debe incluir una lista features"] };
  }
  const errors: string[] = [];
  const seen = new Set<string>();
  value.features.forEach((feature: unknown, index: number) => {
    if (!isRecord(feature) || !hasText(feature.id) || !hasText(feature.name)) {
      errors.push(`funcionalidad ${index + 1}: faltan id o name`);
      return;
    }
    if (seen.has(feature.id)) errors.push(`identificador repetido: ${feature.id}`);
    seen.add(feature.id);
  });
  return errors.length ? { valid: false, errors } : { valid: true, errors: [] };
}

export function validateGlossary(value: unknown): ValidationResult {
  if (!isRecord(value) || !Array.isArray(value.terms)) {
    return { valid: false, errors: ["el glosario debe incluir terms"] };
  }
  const errors = value.terms.flatMap((entry: unknown, index: number) =>
    isRecord(entry) && hasText(entry.term) && hasText(entry.definition)
      ? []
      : [`entrada ${index + 1}: término o definición inválidos`]
  );
  return errors.length ? { valid: false, errors } : { valid: true, errors: [] };
}

export function validateToolBackup(value: unknown): ValidationResult {
  if (!isRecord(value)) {
    return { valid: false, errors: ["el respaldo no es un objeto JSON"] };
  }
  const errors: string[] = [];
  if (value.format !== "test-chatgpt-tools-backup") errors.push("formato de respaldo desconocido");
  if (value.version !== 1) errors.push("versión de respaldo no compatible");
  if (!hasText(value.created)) errors.push("falta la fecha de creación");
  if (!isRecord(value.data)) errors.push("falta el bloque de datos");
  return errors.length ? { valid: false, errors } : { valid: true, errors: [] };
}

export function normalizeSearchHistory(value: unknown, limit = 20): string[] {
  if (!Array.isArray(value)) return [];
  const unique = new Set<string>();
  for (const item of value) {
    if (typeof item === "string" && item.trim()) {
      unique.add(item.trim().slice(0, 160));
    }
    if (unique.size >= Math.max(1, limit)) break;
  }
  return [...unique];
}

export function summarizeIdeas(ideas: readonly IdeaCard[]): {
  total: number;
  saved: number;
  categories: number;
} {
  const categories = new Set(ideas.map((idea) => idea.category));
  return {
    total: ideas.length,
    saved: ideas.filter((idea) => idea.saved).length,
    categories: categories.size,
  };
}
