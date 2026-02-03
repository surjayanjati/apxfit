import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../Interface/userInterface';

const STORAGE_KEY = "user";
const JWT_TOKEN_KEY = "jwtToken";

const ONBOARDING_KEYS: (keyof User)[] = [
  'name', 'dateOfBirth', 'sex', 'height', 'heightUnit', 'weight', 'weightUnit',
  'goals', 'targetWeight', 'targetDate', 'workoutTime', 'fitnessLevel', 'activityLevel',
  'mealPreferences', 'dietaryRestrictions', 'medicalConditions',
];
const NUTRITION_KEYS: (keyof User)[] = [
  "calorieIntake",
  "protein",
  "fat",
  "carbs",
  "water",
  "steps",
];

/**
 * User AsyncStorage Utilities
 * Single user object under "user". onboarding / nutrition are booleans at root.
 * All other fields (heightUnit, weight, etc.) at user root. Stored shape = User.
 */
export const userAsyncStorageUtils = {
  getUser: async (): Promise<User | null> => {
    try {
      const userJson = await AsyncStorage.getItem(STORAGE_KEY);
      if (!userJson) return null;
      const user = JSON.parse(userJson) as User;
      if (user.dateOfBirth && typeof user.dateOfBirth === 'string') {
        user.dateOfBirth = new Date(user.dateOfBirth);
      }
      if (user.targetDate && typeof user.targetDate === 'string') {
        user.targetDate = new Date(user.targetDate);
      }
      return user;
    } catch (e) {
      console.error('Error getting user from AsyncStorage:', e);
      return null;
    }
  },

  saveUser: async (user: User): Promise<void> => {
    try {
      const copy = { ...user } as Record<string, unknown>;
      if (copy.dateOfBirth instanceof Date) {
        copy.dateOfBirth = (copy.dateOfBirth as Date).toISOString();
      }
      if (copy.targetDate instanceof Date) {
        copy.targetDate = (copy.targetDate as Date).toISOString();
      }
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(copy));
    } catch (e) {
      console.error('Error saving user to AsyncStorage:', e);
      throw e;
    }
  },

  updateUser: async (updates: Partial<User>): Promise<void> => {
    const existing = await userAsyncStorageUtils.getUser();
    const updated: User = { ...existing, ...updates } as User;
    await userAsyncStorageUtils.saveUser(updated);
  },

  saveUserEmail: async (email: string): Promise<void> => {
    await userAsyncStorageUtils.updateUser({ email });
  },

  getUserEmail: async (): Promise<string | null> => {
    const u = await userAsyncStorageUtils.getUser();
    return u?.email ?? null;
  },

  saveUserToken: async (token: string): Promise<void> => {
    await AsyncStorage.setItem(JWT_TOKEN_KEY, token);
  },

  getUserToken: async (): Promise<string | null> => {
    return AsyncStorage.getItem(JWT_TOKEN_KEY);
  },

  clearUserToken: async (): Promise<void> => {
    await AsyncStorage.removeItem(JWT_TOKEN_KEY);
  },

  saveOnboardingData: async (
    data: Partial<Pick<User, (typeof ONBOARDING_KEYS)[number]>>,
    markComplete?: boolean
  ): Promise<void> => {
    const existing = (await userAsyncStorageUtils.getUser()) ?? {};
    const merged = { ...existing, ...data } as User;
    if (markComplete) merged.onboarding = true;
    await userAsyncStorageUtils.saveUser(merged);
  },

  getOnboardingData: async (): Promise<Pick<User, (typeof ONBOARDING_KEYS)[number]> | null> => {
    const u = await userAsyncStorageUtils.getUser();
    if (!u) return null;
    const out = {} as Pick<User, (typeof ONBOARDING_KEYS)[number]>;
    for (const k of ONBOARDING_KEYS) {
      if ((u as Record<string, unknown>)[k] !== undefined) {
        (out as Record<string, unknown>)[k] = (u as Record<string, unknown>)[k];
      }
    }
    return Object.keys(out).length ? out : null;
  },

  saveNutritionData: async (
    data: Partial<Pick<User, (typeof NUTRITION_KEYS)[number]>>,
    markComplete?: boolean
  ): Promise<void> => {
    const existing = (await userAsyncStorageUtils.getUser()) ?? {};
    const merged = { ...existing, ...data } as User;
    if (markComplete) merged.nutritionOnboarding = true;
    await userAsyncStorageUtils.saveUser(merged);
  },

  getNutritionData: async (): Promise<
    Pick<User, (typeof NUTRITION_KEYS)[number]> | null
  > => {
    const u = await userAsyncStorageUtils.getUser();
    if (!u) return null;
    const out = {} as Pick<User, (typeof NUTRITION_KEYS)[number]>;
    for (const k of NUTRITION_KEYS) {
      if ((u as Record<string, unknown>)[k] !== undefined) {
        (out as Record<string, unknown>)[k] = (u as Record<string, unknown>)[k];
      }
    }
    return Object.keys(out).length ? out : null;
  },

  clearUserData: async (): Promise<void> => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      await AsyncStorage.removeItem(JWT_TOKEN_KEY);
    } catch (e) {
      console.error("Error clearing user data:", e);
      throw e;
    }
  },

  clearAllStorage: async (): Promise<void> => {
    try {
      await AsyncStorage.clear();
    } catch (e) {
      console.error('Error clearing AsyncStorage:', e);
      throw e;
    }
  },
};
