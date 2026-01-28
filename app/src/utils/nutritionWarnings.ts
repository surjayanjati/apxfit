import {
  getCalorieBenchmark,
  getProteinBenchmarkGPerKg,
  getFatBenchmark,
  getCarbsBenchmark,
  getWaterBenchmarkLiters,
  getStepsBenchmark,
} from '../static/dataBenchmark';

export type NutritionKey = 'calories' | 'protein' | 'fat' | 'carbs' | 'water' | 'steps';

export interface NutritionWarnings {
  calories?: string | null;
  protein?: string | null;
  fat?: string | null;
  carbs?: string | null;
  water?: string | null;
  steps?: string | null;
}

export interface NutritionWarningContext {
  currentWeight?: number;
  calorieIntake?: number;
  bmr?: number;
  goals?: string[];
}

export const getNutritionWarning = (
  key: NutritionKey,
  value: number,
  context?: NutritionWarningContext
): string | null => {
  const goals = context?.goals;

  if (key === 'calories') {
    const bmr = context?.bmr ?? 2000;
    const bench = getCalorieBenchmark(goals, bmr);
    if (value <= bench.veryLow) {
      return 'This calorie intake is dangerously low and may cause health issues. Please consult a healthcare professional.';
    }
    if (value <= bench.low) {
      return 'This calorie intake may be too low for sustainable weight loss. Consider increasing slightly.';
    }
    if (value >= bench.veryHigh) {
      return 'This calorie intake is extremely high and may lead to excessive weight gain. Please consult a healthcare professional.';
    }
    if (value >= bench.high) {
      return 'This calorie intake is quite high. Make sure this aligns with your fitness goals.';
    }
  } else if (key === 'protein') {
    const weight = context?.currentWeight;
    if (!weight || weight <= 0) return null;
    const bench = getProteinBenchmarkGPerKg(goals, weight);
    const proteinPerKg = value / weight;
    if (proteinPerKg <= bench.veryLow) {
      return 'Very low protein intake. This may not be sufficient for muscle maintenance.';
    }
    if (proteinPerKg <= bench.low) {
      return 'Low protein intake. Consider increasing for better results.';
    }
    if (proteinPerKg >= bench.veryHigh) {
      return 'Very high protein intake. This may be excessive.';
    }
    if (proteinPerKg >= bench.high) {
      return 'High protein intake. Make sure to stay hydrated.';
    }
  } else if (key === 'fat') {
    const cal = context?.calorieIntake;
    if (!cal || cal <= 0) return null;
    const bench = getFatBenchmark(goals);
    const fatPct = (value * 9 / cal) * 100;
    if (fatPct <= bench.veryLow) {
      return 'Very low fat intake. Essential fats are important for health.';
    }
    if (fatPct <= bench.low) {
      return 'Low fat intake. Consider increasing for optimal health.';
    }
    if (fatPct >= bench.veryHigh) {
      return 'Very high fat intake. This may be excessive.';
    }
    if (fatPct >= bench.high) {
      return 'High fat intake. Monitor your overall calorie balance.';
    }
  } else if (key === 'carbs') {
    const cal = context?.calorieIntake;
    if (!cal || cal <= 0) return null;
    const bench = getCarbsBenchmark(goals);
    const carbPct = (value * 4 / cal) * 100;
    if (carbPct <= bench.veryLow) {
      return 'Very low carb intake. Carbs fuel activity and recovery.';
    }
    if (carbPct <= bench.low) {
      return 'Low carb intake. Consider increasing for energy and performance.';
    }
    if (carbPct >= bench.veryHigh) {
      return 'Very high carb intake. Balance with protein and fat.';
    }
    if (carbPct >= bench.high) {
      return 'High carb intake. Ensure it aligns with your goals.';
    }
  } else if (key === 'water') {
    const weight = context?.currentWeight;
    if (!weight || weight <= 0) return null;
    const bench = getWaterBenchmarkLiters(goals, weight);
    if (value <= bench.veryLow) {
      return 'Very low water intake. Dehydration can affect performance and health.';
    }
    if (value <= bench.low) {
      return 'Low water intake. Consider increasing for optimal hydration.';
    }
    if (value >= bench.veryHigh) {
      return 'Very high water intake. Excessive water can be dangerous.';
    }
    if (value >= bench.high) {
      return 'High water intake. Make sure to balance electrolytes.';
    }
  } else if (key === 'steps') {
    const bench = getStepsBenchmark(goals);
    if (value <= bench.veryLow) {
      return 'Very low step count. Regular movement is important for health.';
    }
    if (value <= bench.low) {
      return 'Low step count. Consider increasing daily activity.';
    }
    if (value >= bench.veryHigh) {
      return 'Very high step count. Make sure to allow adequate recovery.';
    }
    if (value >= bench.high) {
      return 'High step count. Ensure proper rest and recovery.';
    }
  }

  return null;
};
