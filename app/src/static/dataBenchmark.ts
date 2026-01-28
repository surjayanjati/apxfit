export type GoalCategory = 'lose' | 'gain' | 'maintain';

/** Map goal id → benchmark category. Multi-select: use first selected for nutrition. */
export const goalToCategory: Record<string, GoalCategory> = {
  lose_weight: 'lose',
  get_toned: 'lose',
  improve_endurance: 'lose',
  build_muscle: 'gain',
  increase_strength: 'gain',
  maintain_fitness: 'maintain',
};

export function getGoalCategory(goals: string[] | undefined): GoalCategory {
  if (!goals?.length) return 'maintain';
  for (const g of goals) {
    if (goalToCategory[g]) return goalToCategory[g];
  }
  return 'maintain';
}

const CALORIES_MIN = 800;
const CALORIES_MAX = 5500;
const CALORIES_LOW = 1000; // always 1000
const REFERENCE_WEIGHT_KG = 70;

/** Clamp value between min and max. */
function clamp(value: number, minVal: number, maxVal: number): number {
  return Math.min(maxVal, Math.max(minVal, value));
}

// -----------------------------------------------------------------------------
// CALORIES: BMR- and goal-based formulas (fat loss vs muscle gain vs maintain)
// -----------------------------------------------------------------------------

export interface CalorieBenchmark {
  min: number;
  max: number;
  veryLow: number;
  low: number;
  high: number;
  veryHigh: number;
}

/**
 * Calorie benchmarks from BMR and goal. Fat loss vs muscle gain vs maintain
 * use different formulas. Low is always 1000.
 */
export function getCalorieBenchmark(
  goals: string[] | undefined,
  bmr: number
): CalorieBenchmark {
  const g = getGoalCategory(goals);
  const veryLow = 800;

  if (g === 'lose') {
    return {
      min: CALORIES_MIN,
      max: CALORIES_MAX,
      veryLow,
      low: CALORIES_LOW,
      high: Math.min(3500, Math.round(bmr * 1.25)),
      veryHigh: Math.min(4500, Math.round(bmr * 1.45)),
    };
  }
  if (g === 'gain') {
    return {
      min: CALORIES_MIN,
      max: CALORIES_MAX,
      veryLow,
      low: CALORIES_LOW,
      high: Math.min(4500, Math.round(bmr * 1.6)),
      veryHigh: Math.min(5500, Math.round(bmr * 2)),
    };
  }
  // maintain
  return {
    min: CALORIES_MIN,
    max: CALORIES_MAX,
    veryLow,
    low: CALORIES_LOW,
    high: Math.min(4000, Math.round(bmr * 1.5)),
    veryHigh: Math.min(5000, Math.round(bmr * 1.75)),
  };
}

// -----------------------------------------------------------------------------
// PROTEIN: Weight-adjusted g/kg (50 kg vs 100 kg have different benchmarks)
// -----------------------------------------------------------------------------

/** Base g/kg per goal (reference 70 kg). Heavier → slightly lower g/kg, lighter → higher. */
const PROTEIN_BASE: Record<
  GoalCategory,
  { veryLow: number; low: number; high: number; veryHigh: number; maxGrams: number }
> = {
  lose: { veryLow: 0.5, low: 1.0, high: 2.2, veryHigh: 3.0, maxGrams: 200 },
  gain: { veryLow: 0.5, low: 1.2, high: 3.0, veryHigh: 4.0, maxGrams: 220 },
  maintain: { veryLow: 0.5, low: 0.8, high: 2.5, veryHigh: 3.5, maxGrams: 210 },
};

export interface ProteinBenchmarkGPerKg {
  veryLow: number;
  low: number;
  high: number;
  veryHigh: number;
}

export interface ProteinBenchmarkGrams {
  veryLow: number;
  low: number;
  high: number;
  veryHigh: number;
  recommended: number;
}

/**
 * Weight-adjusted protein g/kg. Heavier people get slightly lower g/kg thresholds
 * (same absolute grams roughly), lighter get higher. Uses reference 70 kg.
 */
export function getProteinBenchmarkGPerKg(
  goals: string[] | undefined,
  weightKg: number
): ProteinBenchmarkGPerKg {
  const g = getGoalCategory(goals);
  const b = PROTEIN_BASE[g];
  const adj = clamp(REFERENCE_WEIGHT_KG / weightKg, 0.85, 1.2);
  return {
    veryLow: b.veryLow,
    low: Math.round((b.low * adj) * 100) / 100,
    high: Math.round((b.high * adj) * 100) / 100,
    veryHigh: Math.round((b.veryHigh * adj) * 100) / 100,
  };
}

/**
 * Protein benchmarks in grams for sliders, with max cap. Weight-adjusted.
 */
export function getProteinBenchmarkGrams(
  goals: string[] | undefined,
  weightKg: number
): ProteinBenchmarkGrams {
  const g = getGoalCategory(goals);
  const perKg = getProteinBenchmarkGPerKg(goals, weightKg);
  const cap = PROTEIN_BASE[g].maxGrams;

  const grams = (key: keyof ProteinBenchmarkGPerKg) =>
    Math.min(cap, Math.round(weightKg * perKg[key]));

  const low = grams('low');
  const high = grams('high');
  return {
    veryLow: grams('veryLow'),
    low,
    high,
    veryHigh: grams('veryHigh'),
    recommended: Math.round((low + high) / 2),
  };
}

// -----------------------------------------------------------------------------
// FAT & CARBS: % of calories, per goal (no BMR/weight in formula)
// -----------------------------------------------------------------------------

export interface FatBenchmark {
  veryLow: number;
  low: number;
  high: number;
  veryHigh: number;
}

export interface CarbsBenchmark {
  veryLow: number;
  low: number;
  high: number;
  veryHigh: number;
}

const FAT_PCT: Record<GoalCategory, FatBenchmark> = {
  lose: { veryLow: 10, low: 18, high: 35, veryHigh: 45 },
  gain: { veryLow: 10, low: 20, high: 40, veryHigh: 50 },
  maintain: { veryLow: 10, low: 15, high: 40, veryHigh: 50 },
};

const CARBS_PCT: Record<GoalCategory, CarbsBenchmark> = {
  lose: { veryLow: 20, low: 30, high: 55, veryHigh: 65 },
  gain: { veryLow: 25, low: 40, high: 60, veryHigh: 70 },
  maintain: { veryLow: 25, low: 35, high: 55, veryHigh: 65 },
};

export function getFatBenchmark(goals: string[] | undefined): FatBenchmark {
  return FAT_PCT[getGoalCategory(goals)];
}

export function getCarbsBenchmark(goals: string[] | undefined): CarbsBenchmark {
  return CARBS_PCT[getGoalCategory(goals)];
}

// -----------------------------------------------------------------------------
// WATER: Weight-based (ml/kg → liters). Different per goal.
// -----------------------------------------------------------------------------

/** ml per kg body weight, per goal. */
const WATER_ML_PER_KG: Record<
  GoalCategory,
  { veryLow: number; low: number; high: number; veryHigh: number }
> = {
  lose: { veryLow: 15, low: 25, high: 45, veryHigh: 60 },
  gain: { veryLow: 15, low: 25, high: 50, veryHigh: 70 },
  maintain: { veryLow: 15, low: 25, high: 50, veryHigh: 70 },
};

export interface WaterBenchmarkLiters {
  veryLow: number;
  low: number;
  high: number;
  veryHigh: number;
  recommended: number;
}

export function getWaterBenchmarkLiters(
  goals: string[] | undefined,
  weightKg: number
): WaterBenchmarkLiters {
  const g = getGoalCategory(goals);
  const m = WATER_ML_PER_KG[g];
  const toL = (mlPerKg: number) => Math.round((weightKg * mlPerKg) / 10) / 100;
  const veryLow = toL(m.veryLow);
  const low = toL(m.low);
  const high = toL(m.high);
  const veryHigh = toL(m.veryHigh);
  return {
    veryLow,
    low,
    high,
    veryHigh,
    recommended: Math.round(((low + high) / 2) * 10) / 10,
  };
}

// -----------------------------------------------------------------------------
// STEPS: Per goal, fixed (not weight-based)
// -----------------------------------------------------------------------------

export interface StepsBenchmark {
  veryLow: number;
  low: number;
  high: number;
  veryHigh: number;
  recommended: number;
}

const STEPS_BASE: Record<GoalCategory, StepsBenchmark> = {
  lose: {
    veryLow: 2000,
    low: 5000,
    high: 18000,
    veryHigh: 28000,
    recommended: 11500,
  },
  gain: {
    veryLow: 2000,
    low: 4000,
    high: 20000,
    veryHigh: 30000,
    recommended: 12000,
  },
  maintain: {
    veryLow: 2000,
    low: 4000,
    high: 20000,
    veryHigh: 30000,
    recommended: 12000,
  },
};

export function getStepsBenchmark(goals: string[] | undefined): StepsBenchmark {
  return STEPS_BASE[getGoalCategory(goals)];
}

// -----------------------------------------------------------------------------
// Legacy flat NutritionBenchmark (for backward compat). Prefer formula APIs above.
// -----------------------------------------------------------------------------

export interface NutritionBenchmark {
  calories: CalorieBenchmark;
  protein: ProteinBenchmarkGPerKg & { recommended: number };
  fat: FatBenchmark;
  carbs: CarbsBenchmark;
  water: WaterBenchmarkLiters;
  steps: StepsBenchmark;
}

function buildLegacyBenchmark(
  goals: string[] | undefined,
  bmr: number,
  weightKg: number
): NutritionBenchmark {
  const cal = getCalorieBenchmark(goals, bmr);
  const proteinGPerKg = getProteinBenchmarkGPerKg(goals, weightKg);
  const mid = (a: number, b: number) => (a + b) / 2;
  const water = getWaterBenchmarkLiters(goals, weightKg);
  return {
    calories: cal,
    protein: {
      ...proteinGPerKg,
      recommended: mid(proteinGPerKg.low, proteinGPerKg.high),
    },
    fat: getFatBenchmark(goals),
    carbs: getCarbsBenchmark(goals),
    water,
    steps: getStepsBenchmark(goals),
  };
}

/** Legacy: requires bmr + weight. Prefer getCalorieBenchmark, getProteinBenchmarkGrams, etc. */
export function getNutritionBenchmark(
  goals: string[] | undefined,
  context?: { bmr?: number; weightKg?: number }
): NutritionBenchmark {
  const bmr = context?.bmr ?? 2000;
  const weight = context?.weightKg ?? 70;
  return buildLegacyBenchmark(goals, bmr, weight);
}

/** @deprecated Use getCalorieBenchmark, getProteinBenchmarkGrams, etc. */
export const nutritionBenchmark: NutritionBenchmark = buildLegacyBenchmark(
  undefined,
  2000,
  70
);
