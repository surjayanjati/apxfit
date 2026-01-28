import type { OnboardingBottomSheetDataItem } from './OnboardingStaticData';

/**
 * Nutrition info for InformationCard modals (BMR & Calorie, Macros, Water & Steps).
 */
export const nutritionInfoData: Record<string, OnboardingBottomSheetDataItem> = {
  bmr: {
    title: 'Basal Metabolic Rate (BMR)',
    description:
      'Your BMR is the number of calories your body burns at rest to maintain basic physiological functions like breathing, circulation, and cell production.',
    details: [
      'BMR accounts for about 60-75% of your total daily calorie expenditure.',
      "It's calculated based on your age, sex, height, and weight using the Mifflin-St Jeor equation.",
      'Factors like muscle mass, genetics, and hormones can affect your BMR.',
      'Your BMR decreases with age and increases with muscle mass.',
      'This is the minimum number of calories you need to consume daily to maintain basic bodily functions.',
    ],
    examples: [
      'A 30-year-old male, 70 kg, 175 cm → BMR ~1,650 kcal/day.',
      'A 28-year-old female, 60 kg, 165 cm → BMR ~1,380 kcal/day.',
      'A 45-year-old male, 85 kg, 180 cm → BMR ~1,780 kcal/day.',
    ],
  },
  weeklyChange: {
    title: 'Estimated Weekly Change',
    description:
      "This shows how much weight you'll likely gain or lose per week based on your calorie intake vs. your BMR. We use established formulas: the Mifflin–St Jeor equation for BMR and the standard ~7,700 kcal per kg of body weight to estimate weekly change. A deficit leads to loss, a surplus to gain.",
    details: [
      'Formula: (daily calorie intake − BMR) × 7 ÷ 7,700 ≈ kg gained or lost per week.',
      '~7,700 calories ≈ 1 kg of body weight (evidence-based rule of thumb).',
      'Safe loss: 0.5–1 kg/week. Safe gain: 0.25–0.5 kg/week.',
      'Adjust your daily calories using the slider to change this rate.',
    ],
  },
  maintenance: {
    title: "Why maintenance doesn't change",
    description:
      "When you're at maintenance, your calorie intake matches your energy expenditure. We keep it unchanged—no deficit or surplus—so your weight stays stable. Our calculations use the Mifflin–St Jeor equation for BMR and ~7,700 kcal per kg for weekly change.",
    details: [
      'Maintenance = calories in ≈ calories out (BMR + activity).',
      'Adding a deficit would make you lose; adding a surplus would make you gain.',
      "We don't change your intake at maintenance so you can stay at your current weight.",
      "All estimates follow these formulas, so they're consistent and transparent.",
    ],
  },
  calorieIntake: {
    title: 'Daily Calorie Intake',
    description: 'Your daily calorie intake determines whether you gain, lose, or maintain weight.',
    details: [
      'To lose weight: Consume fewer calories than your BMR + activity level (calorie deficit).',
      'To gain weight: Consume more calories than your BMR + activity level (calorie surplus).',
      'To maintain weight: Match your calorie intake to your total daily energy expenditure.',
      'A safe rate of weight loss is 0.5-1 kg per week (500-1000 calorie deficit per day).',
      'A safe rate of weight gain is 0.25-0.5 kg per week (250-500 calorie surplus per day).',
    ],
    examples: [
      'BMR 1,600 kcal, light activity (×1.375) → ~2,200 kcal to maintain.',
      'Target −500 kcal/day deficit → ~1,700 kcal for weight loss.',
      'Target +250 kcal/day surplus → ~2,450 kcal for muscle gain.',
    ],
  },
  protein: {
    title: 'Protein',
    description:
      'Protein is essential for building and repairing muscle tissue, supporting immune function, and maintaining healthy metabolism.',
    details: [
      'Recommended intake: 1.6-2.2 grams per kg of body weight for active individuals.',
      'Protein helps preserve muscle mass during weight loss.',
      'It supports recovery after workouts and promotes muscle growth.',
      'Good sources include lean meats, fish, eggs, dairy, legumes, and plant-based proteins.',
      'Distribute protein intake throughout the day for optimal absorption.',
    ],
    examples: [
      '70 kg person, 1.6 g/kg → ~112 g protein per day.',
      '80 kg person, 2.0 g/kg (muscle gain) → ~160 g protein per day.',
      'Roughly: 100 g chicken breast ≈ 31 g protein, 1 large egg ≈ 6 g.',
    ],
  },
  carbs: {
    title: 'Carbohydrates',
    description: 'Carbs are your body’s main energy source and support exercise and recovery.',
    details: [
      'Recommended intake: typically 45–65% of total calories, depending on your goals.',
      'Carbs fuel workouts and help spare protein for muscle repair.',
      'Focus on whole grains, fruits, vegetables, and legumes.',
      'Timing carbs around training can support performance.',
    ],
    examples: [
      '2,000 kcal/day, 50% from carbs → ~250 g carbs (2,000 × 0.5 ÷ 4).',
      '1,800 kcal/day, 45% from carbs → ~203 g carbs per day.',
    ],
  },
  fat: {
    title: 'Fat',
    description: 'Dietary fat is essential for hormone production, vitamin absorption, and overall health.',
    details: [
      'Recommended intake: 20-35% of total daily calories.',
      'Essential fats (omega-3 and omega-6) cannot be produced by the body.',
      'Fat provides 9 calories per gram (more than protein or carbs).',
      'Focus on healthy fats from sources like avocados, nuts, seeds, and fish.',
      'Avoid trans fats and limit saturated fats.',
    ],
    examples: [
      '2,000 kcal/day, 25% from fat → ~56 g fat (2,000 × 0.25 ÷ 9).',
      '1,800 kcal/day, 30% from fat → ~60 g fat per day.',
      'Roughly: 1 tbsp olive oil ≈ 14 g fat, 30 g almonds ≈ 15 g fat.',
    ],
  },
  water: {
    title: 'Water Intake',
    description: 'Proper hydration is crucial for optimal performance, recovery, and overall health.',
    details: [
      'Recommended intake: 35ml per kg of body weight, or 2-3 liters per day.',
      'Active individuals need more water to replace fluids lost through sweat.',
      'Water supports metabolism, nutrient transport, and temperature regulation.',
      'Signs of dehydration include dark urine, fatigue, and headaches.',
      'Drink water throughout the day, not just during workouts.',
    ],
  },
  steps: {
    title: 'Daily Steps',
    description: 'Daily step count is a simple way to track your overall physical activity level.',
    details: [
      'Recommended: 10,000 steps per day for general health.',
      'More steps can help with weight management and cardiovascular health.',
      'Gradually increase your step count to avoid overuse injuries.',
      'Combine steps with structured exercise for best results.',
      'Track your progress and set realistic goals based on your current activity level.',
    ],
  },
};

/**
 * "About calorie change" section content (OnboardingInfoSection on BMR & Calorie screen).
 */
export const nutritionAboutCalorieChange = {
  maintenance:
    "You're at maintenance. We keep your calories unchanged to match your expenditure—no deficit or surplus—so your weight stays stable. Our estimates use the Mifflin–St Jeor equation for BMR and the standard ~7,700 kcal per kg rule for weekly change.",
  deficitSurplus:
    "A calorie deficit helps you lose weight; a surplus helps you gain. Adjust the slider to change your rate. We use the Mifflin–St Jeor equation for BMR and ~7,700 kcal per kg of body weight to estimate weekly change.",
} as const;
