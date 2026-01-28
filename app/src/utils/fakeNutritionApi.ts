import { User } from '../Interface/userInterface';

/** Payload we send to the fake API (user + any extras). */
export interface NutritionProceedPayload {
  user: User;
  bmr?: number;
  source: 'nutrition_proceed';
}

/**
 * Fake API call invoked when user taps Proceed on Nutrition (Water & Steps).
 * Logs full user data to console, then resolves after a short delay.
 */
export async function fakeSubmitNutritionApi(
  payload: NutritionProceedPayload
): Promise<{ success: boolean }> {
  console.log('[Nutrition Proceed] Full user data:', JSON.stringify(payload, null, 2));
  await new Promise<void>((resolve) => {
    setTimeout(() => resolve(), 800);
  });
  return { success: true };
}
