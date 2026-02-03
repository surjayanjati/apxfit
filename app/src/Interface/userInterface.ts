/**
 * Onboarding fields (flat on User). Used for form state and BMR calc.
 */
export interface OnboardingData {
  name: string;
  dateOfBirth: Date;
  sex: 'male' | 'female' | 'other';
  height: number;
  heightUnit: 'cm' | 'ft';
  weight: number;
  weightUnit: 'kg' | 'lb';
  goals: string[];
  targetWeight?: number;
  targetDate?: Date;
  workoutTime?: 'morning' | 'afternoon' | 'evening' | 'flexible' | null;
  fitnessLevel?: 'beginner' | 'intermediate' | 'advanced' | null;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  mealPreferences?: string[] | null;
  dietaryRestrictions?: string[] | null;
  medicalConditions?: string[];
}

/**
 * Nutrition fields (flat on User). Used for form state.
 */
export interface NutritionData {
  calorieIntake: number;
  protein: number;
  fat: number;
  carbs: number;
  water: number;
  steps: number;
}

/**
 * User: everything at root (User + UserDetails merged).
 * onboarding / nutritionOnboarding are booleans (true when completed).
 */
export interface User {
  _id?: string;
  email?: string;
  onboarding?: boolean;
  nutritionOnboarding?: boolean;
  // Onboarding fields (flat)
  name?: string;
  dateOfBirth?: Date;
  sex?: 'male' | 'female' | 'other';
  height?: number;
  heightUnit?: 'cm' | 'ft';
  weight?: number;
  weightUnit?: 'kg' | 'lb';
  goals?: string[];
  targetWeight?: number;
  targetDate?: Date;
  workoutTime?: 'morning' | 'afternoon' | 'evening' | 'flexible' | null;
  fitnessLevel?: 'beginner' | 'intermediate' | 'advanced' | null;
  activityLevel?: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  mealPreferences?: string[] | null;
  dietaryRestrictions?: string[] | null;
  medicalConditions?: string[];
  // From latest Target (when merged from backend)
  calorieIntake?: number;
  protein?: number;
  fat?: number;
  carbs?: number;
  water?: number;
  steps?: number;
}

export interface LoginRequestBody {
  email?: string;
  password?: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: User | Record<string, unknown>;
  jwtToken?: string | null;
}

export interface OTPVerifyRequestBody {
  email?: string;
  otp?: string;
}

export interface OTPVerifyResponse {
  success: boolean;
  message: string;
  data: User | Record<string, unknown>;
  jwtToken?: string | null;
}
