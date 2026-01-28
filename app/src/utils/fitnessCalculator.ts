import { OnboardingData } from '../Interface/userInterface';

/**
 * Body Metrics Calculator
 * Handles BMR, TDEE, BMI, and goal recommendations
 */
export const bodyMetrics = {
  /**
   * Calculate age from date of birth
   */
  calculateAge: (dateOfBirth: Date): number => {
    const today = new Date();
    let age = today.getFullYear() - dateOfBirth.getFullYear();
    const monthDiff = today.getMonth() - dateOfBirth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dateOfBirth.getDate())) {
      age--;
    }
    return age;
  },

  /**
   * Calculate BMI (Body Mass Index)
   * @param weight - Weight in kg
   * @param height - Height in cm
   * @returns BMI value (rounded to 1 decimal)
   */
  calculateBMI: (weight: number, height: number): number => {
    // BMI = weight (kg) / (height (m))^2
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    return Math.round(bmi * 10) / 10;
  },

  /**
   * Get BMI category
   * @param bmi - BMI value
   * @returns BMI category string
   */
  getBMICategory: (bmi: number): 'underweight' | 'normal' | 'overweight' | 'obese' => {
    if (bmi < 18.5) return 'underweight';
    if (bmi < 25) return 'normal';
    if (bmi < 30) return 'overweight';
    return 'obese';
  },

  /**
   * Calculate BMR (Basal Metabolic Rate) using Mifflin-St Jeor Equation
   * @param weight - Weight in kg
   * @param height - Height in cm
   * @param age - Age in years
   * @param sex - 'male' | 'female' | 'other'
   * @returns BMR in kcal
   */
  calculateBMR: (weight: number, height: number, age: number, sex: 'male' | 'female' | 'other'): number => {
    let bmr: number;
    
    // Mifflin-St Jeor Equation
    if (sex === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    
    return Math.round(bmr);
  },

  /**
   * Calculate TDEE (Total Daily Energy Expenditure) from BMR and activity level
   * @param bmr - Basal Metabolic Rate in kcal
   * @param activityLevel - Activity level
   * @returns TDEE in kcal
   */
  calculateTDEE: (bmr: number, activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'): number => {
    const activityMultipliers: Record<string, number> = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9,
    };
    
    const tdee = bmr * (activityMultipliers[activityLevel] || 1.2);
    return Math.round(tdee);
  },

  /**
   * Calculate BMR and TDEE from onboarding data
   * @param data - Onboarding data
   * @returns TDEE (which is BMR * activity multiplier)
   */
  calculateBMRFromData: (data: OnboardingData): number => {
    const age = bodyMetrics.calculateAge(data.dateOfBirth);
    const bmr = bodyMetrics.calculateBMR(data.weight, data.height, age, data.sex);
    const tdee = bodyMetrics.calculateTDEE(bmr, data.activityLevel);
    return tdee;
  },

  /**
   * Recommend goals based on BMI, weight, height, and gender
   * Accounts for BMI limitations in tall individuals
   * @param weight - Weight in kg
   * @param height - Height in cm
   * @param sex - 'male' | 'female' | 'other'
   * @returns Array of recommended goal IDs
   */
  recommendGoals: (weight: number, height: number, sex: 'male' | 'female' | 'other'): string[] => {
    const bmi = bodyMetrics.calculateBMI(weight, height);
    const category = bodyMetrics.getBMICategory(bmi);
    const recommendedGoals: string[] = [];

    // Adjust thresholds for very tall individuals (BMI limitations)
    // For males 190cm+ and females 180cm+, BMI can be misleading due to natural body scaling
    const isVeryTall = (sex === 'male' && height >= 190) || (sex === 'female' && height >= 180);
    const adjustedOverweightThreshold = isVeryTall ? 27 : 25; // More lenient for tall people
    const adjustedObeseThreshold = isVeryTall ? 32 : 30;

    // Determine adjusted category for tall individuals
    let adjustedCategory = category;
    if (isVeryTall) {
      if (bmi < 18.5) {
        adjustedCategory = 'underweight';
      } else if (bmi < adjustedOverweightThreshold) {
        adjustedCategory = 'normal';
      } else if (bmi < adjustedObeseThreshold) {
        adjustedCategory = 'overweight';
      } else {
        adjustedCategory = 'obese';
      }
    }

    switch (adjustedCategory) {
      case 'underweight':
        // Underweight: focus on building muscle and strength
        recommendedGoals.push('build_muscle');
        recommendedGoals.push('increase_strength');
        break;
      
      case 'normal':
        // Normal weight: maintain or get toned
        recommendedGoals.push('maintain_fitness');
        recommendedGoals.push('get_toned');
        break;
      
      case 'overweight':
        // Overweight: For tall people, prefer toning/maintenance; for others, lose weight
        if (isVeryTall && bmi < 28) {
          // Tall people in borderline overweight: focus on toning rather than weight loss
          recommendedGoals.push('get_toned');
          recommendedGoals.push('improve_endurance');
        } else {
          // Standard overweight recommendation
          recommendedGoals.push('lose_weight');
          recommendedGoals.push('improve_endurance');
        }
        break;
      
      case 'obese':
        // Obese: primarily lose weight, improve endurance
        recommendedGoals.push('lose_weight');
        recommendedGoals.push('improve_endurance');
        break;
    }

    return recommendedGoals;
  },

  /**
   * Calculate base calorie intake based on target weight
   * @param bmr - Basal Metabolic Rate in kcal
   * @param currentWeight - Current weight in kg
   * @param targetWeight - Target weight in kg (optional)
   * @param weeksToTarget - Number of weeks to reach target (default: 12)
   * @returns Recommended base calories in kcal
   */
  calculateBaseCalories: (bmr: number, currentWeight: number, targetWeight?: number, weeksToTarget: number = 12): number => {
    if (!targetWeight) return bmr;
    
    const weightDiff = targetWeight - currentWeight;
    const weeklyChange = weightDiff / weeksToTarget; // kg per week
    
    // 1 kg = ~7700 calories
    // Weekly deficit/surplus = weeklyChange * 7700
    // Daily deficit/surplus = (weeklyChange * 7700) / 7
    const dailyAdjustment = (weeklyChange * 7700) / 7;
    
    return Math.round(bmr + dailyAdjustment);
  },

  /**
   * Calculate weekly weight change based on calorie difference
   * @param calorieIntake - Daily calorie intake in kcal
   * @param bmr - Basal Metabolic Rate in kcal
   * @returns Weekly weight change in kg (positive = gain, negative = loss)
   */
  calculateWeeklyWeightChange: (calorieIntake: number, bmr: number): number => {
    const dailyDifference = calorieIntake - bmr;
    const weeklyDifference = dailyDifference * 7;
    const weeklyWeightChange = weeklyDifference / 7700; // 1 kg = 7700 calories
    return Math.round(weeklyWeightChange * 100) / 100; // Round to 2 decimal places
  },

  /**
   * Calculate minimum calories for slider
   * @param bmr - Basal Metabolic Rate in kcal
   * @param minOffset - Minimum offset from BMR (default: -500)
   * @param absoluteMin - Absolute minimum calories (default: 800)
   * @returns Minimum calories
   */
  calculateMinCalories: (bmr: number, minOffset: number = -500, absoluteMin: number = 800): number => {
    return Math.max(absoluteMin, bmr + minOffset);
  },

  /**
   * Calculate maximum calories for slider
   * @param bmr - Basal Metabolic Rate in kcal
   * @param maxOffset - Maximum offset from BMR (default: 1500)
   * @returns Maximum calories
   */
  calculateMaxCalories: (bmr: number, maxOffset: number = 1500): number => {
    return bmr + maxOffset;
  },

  /**
   * Evaluate whether a target weight is within the healthy range for a given height.
   * Uses BMI 18.5–25 as the healthy range. Does not block the user; use for recommendations only.
   * @param heightCm - Height in cm
   * @param targetWeightKg - Target weight in kg
   * @returns { isRecommended: boolean; message: string } — message is contextual when not recommended
   */
  evaluateTargetWeight: (
    heightCm: number,
    targetWeightKg: number
  ): { isRecommended: boolean; message: string } => {
    const heightM = heightCm / 100;
    const minHealthyKg = 18.5 * heightM * heightM;
    const maxHealthyKg = 25 * heightM * heightM;
    const minRounded = Math.round(minHealthyKg);
    const maxRounded = Math.round(maxHealthyKg);

    if (targetWeightKg < minHealthyKg) {
      return {
        isRecommended: false,
        message: `We don't recommend this target. For your height, a weight below ${minRounded} kg is considered underweight and can affect energy and overall health. Consider aiming for a weight within the healthy range (${minRounded}–${maxRounded} kg) for sustainable results.`,
      };
    }
    if (targetWeightKg > maxHealthyKg) {
      return {
        isRecommended: false,
        message: `We don't recommend this target. For your height, a weight above ${maxRounded} kg is above the healthy range and can increase health risks. Consider aiming for a weight within ${minRounded}–${maxRounded} kg for sustainable results.`,
      };
    }
    return {
      isRecommended: true,
      message: '',
    };
  },
};

/**
 * Macro Calculator
 * Handles protein, fat, fiber, water, and steps calculations
 */
export const macroCalculator = {
  /**
   * Calculate recommended protein intake
   * @param currentWeight - Current weight in kg
   * @param proteinPerKg - Protein per kg body weight (default: 1.6g)
   * @returns Recommended protein in grams
   */
  calculateProtein: (currentWeight: number, proteinPerKg: number = 1.6): number => {
    return Math.round(currentWeight * proteinPerKg);
  },

  /**
   * Calculate recommended fat intake
   * @param calorieIntake - Daily calorie intake in kcal
   * @param fatPercentage - Percentage of calories from fat (default: 25%)
   * @returns Recommended fat in grams
   */
  calculateFat: (calorieIntake: number, fatPercentage: number = 25): number => {
    // Fat has 9 calories per gram
    return Math.round((calorieIntake * (fatPercentage / 100)) / 9);
  },

  /**
   * Calculate recommended fiber intake
   * @param defaultFiber - Default fiber in grams (default: 30g)
   * @returns Recommended fiber in grams
   */
  calculateFiber: (defaultFiber: number = 30): number => {
    return defaultFiber;
  },

  /**
   * Calculate recommended water intake
   * @param currentWeight - Current weight in kg
   * @param mlPerKg - Milliliters per kg body weight (default: 35ml)
   * @returns Recommended water in liters (rounded to 1 decimal)
   */
  calculateWater: (currentWeight: number, mlPerKg: number = 35): number => {
    const waterInLiters = (currentWeight * mlPerKg) / 1000;
    return Math.round(waterInLiters * 10) / 10; // Round to 1 decimal place
  },

  /**
   * Calculate default steps goal
   * @param defaultSteps - Default steps (default: 10000)
   * @returns Recommended steps
   */
  calculateSteps: (defaultSteps: number = 10000): number => {
    return defaultSteps;
  },

  /**
   * Calculate minimum protein based on weight
   * @param currentWeight - Current weight in kg
   * @param minPerKg - Minimum protein per kg (default: 0.5g)
   * @returns Minimum protein in grams
   */
  calculateMinProtein: (currentWeight: number, minPerKg: number = 0.5): number => {
    return Math.round(currentWeight * minPerKg);
  },

  /**
   * Calculate maximum protein based on weight
   * @param currentWeight - Current weight in kg
   * @param maxPerKg - Maximum protein per kg (default: 4.0g)
   * @returns Maximum protein in grams
   */
  calculateMaxProtein: (currentWeight: number, maxPerKg: number = 4.0): number => {
    return Math.round(currentWeight * maxPerKg);
  },

  /**
   * Calculate minimum fat based on calorie intake
   * @param calorieIntake - Daily calorie intake in kcal
   * @param minPercentage - Minimum percentage of calories from fat (default: 10%)
   * @returns Minimum fat in grams
   */
  calculateMinFat: (calorieIntake: number, minPercentage: number = 10): number => {
    return Math.round((calorieIntake * (minPercentage / 100)) / 9);
  },

  /**
   * Calculate maximum fat based on calorie intake
   * @param calorieIntake - Daily calorie intake in kcal
   * @param maxPercentage - Maximum percentage of calories from fat (default: 50%)
   * @returns Maximum fat in grams
   */
  calculateMaxFat: (calorieIntake: number, maxPercentage: number = 50): number => {
    return Math.round((calorieIntake * (maxPercentage / 100)) / 9);
  },

  /**
   * Calculate recommended carbs intake
   * @param calorieIntake - Daily calorie intake in kcal
   * @param carbPercentage - Percentage of calories from carbs (default: 45%)
   * @returns Recommended carbs in grams
   */
  calculateCarbs: (calorieIntake: number, carbPercentage: number = 45): number => {
    return Math.round((calorieIntake * (carbPercentage / 100)) / 4);
  },

  calculateMinCarbs: (calorieIntake: number, minPercentage: number = 20): number => {
    return Math.round((calorieIntake * (minPercentage / 100)) / 4);
  },

  calculateMaxCarbs: (calorieIntake: number, maxPercentage: number = 70): number => {
    return Math.round((calorieIntake * (maxPercentage / 100)) / 4);
  },
};

/**
 * Legacy export for backward compatibility
 * @deprecated Use bodyMetrics or macroCalculator instead
 */
export const fitnessCalculator = {
  ...bodyMetrics,
  ...macroCalculator,
};
