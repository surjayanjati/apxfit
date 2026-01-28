import type { SubMealMacros } from '../../../Modules/SubMealCard';

export interface SubMealItem {
  name: string;
  macros: SubMealMacros;
  /** e.g. "150 g", "1 cup" */
  quantity?: string | null;
}

export interface MealDetailsData {
  mealName: string;
  mealImage?: string | null;
  subMeals: SubMealItem[];
  /** e.g. "1 serving" */
  quantity?: string | null;
  /** Meal insights as description text */
  insightsDescription?: string | null;
}

export function sumMacros(items: SubMealItem[]): SubMealMacros {
  return items.reduce(
    (acc, s) => ({
      calories: acc.calories + s.macros.calories,
      protein: acc.protein + s.macros.protein,
      fat: acc.fat + s.macros.fat,
      carbs: acc.carbs + s.macros.carbs,
      fiber: (acc.fiber ?? 0) + (s.macros.fiber ?? 0),
    }),
    { calories: 0, protein: 0, fat: 0, carbs: 0, fiber: 0 }
  );
}

export function formatMacros(m: SubMealMacros): string {
  const f = m.fiber ?? 0;
  return `${m.calories} kcal · P ${m.protein}g · F ${m.fat}g · C ${m.carbs}g${f > 0 ? ` · Fiber ${f}g` : ''}`;
}
