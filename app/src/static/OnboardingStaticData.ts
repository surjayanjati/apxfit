export type SexOption = 'male' | 'female' | 'other';
export type WorkoutTimeOption = 'morning' | 'afternoon' | 'evening' | 'flexible';
export type FitnessLevel = 'beginner' | 'intermediate' | 'advanced';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';

export const goalOptions = [
  { id: 'lose_weight', label: 'Lose Weight', icon: '📉', subDetail: 'Burn fat and reduce body weight' },
  { id: 'build_muscle', label: 'Build Muscle', icon: '💪', subDetail: 'Gain lean muscle mass' },
  { id: 'improve_endurance', label: 'Improve Endurance', icon: '🏃', subDetail: 'Boost cardiovascular fitness' },
  { id: 'get_toned', label: 'Get Toned', icon: '✨', subDetail: 'Define and sculpt your body' },
  { id: 'maintain_fitness', label: 'Maintain Fitness', icon: '⚖️', subDetail: 'Keep your current fitness level' },
  { id: 'increase_strength', label: 'Increase Strength', icon: '🔥', subDetail: 'Build power and muscle strength' },
];

export const sexOptions: { value: SexOption; label: string }[] = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
];

export const timeOptions: { value: WorkoutTimeOption; label: string; description: string }[] = [
  { value: 'morning', label: 'Morning', description: '6 AM - 12 PM' },
  { value: 'afternoon', label: 'Afternoon', description: '12 PM - 6 PM' },
  { value: 'evening', label: 'Evening', description: '6 PM - 10 PM' },
  { value: 'flexible', label: 'Flexible', description: 'Any time works' },
];

export const levelOptions: { value: FitnessLevel; label: string; description: string }[] = [
  {
    value: 'beginner',
    label: 'Beginner',
    description: 'New to fitness or returning after a long break',
  },
  {
    value: 'intermediate',
    label: 'Intermediate',
    description: 'Regular workouts, comfortable with basic exercises',
  },
  {
    value: 'advanced',
    label: 'Advanced',
    description: 'Experienced, ready for challenging workouts',
  },
];

export const activityOptions: {
  value: ActivityLevel;
  label: string;
  description: string;
  multiplier: number;
}[] = [
  {
    value: 'sedentary',
    label: 'Sedentary',
    description: 'Little or no exercise, desk job',
    multiplier: 1.2,
  },
  {
    value: 'light',
    label: 'Lightly Active',
    description: 'Light exercise 1-3 days/week',
    multiplier: 1.375,
  },
  {
    value: 'moderate',
    label: 'Moderately Active',
    description: 'Moderate exercise 3-5 days/week',
    multiplier: 1.55,
  },
  {
    value: 'active',
    label: 'Very Active',
    description: 'Hard exercise 6-7 days/week',
    multiplier: 1.725,
  },
  {
    value: 'very_active',
    label: 'Extremely Active',
    description: 'Physical job or 2x training per day',
    multiplier: 1.9,
  },
];

export interface OnboardingPageMandatory {
  pageName: string;
  required: boolean;
}

export const OnboardingDataMandatory: OnboardingPageMandatory[] = [
  { pageName: 'name', required: true },
  { pageName: 'dateOfBirth', required: true },
  { pageName: 'sex', required: true },
  { pageName: 'height', required: true },
  { pageName: 'weight', required: true },
  { pageName: 'goals', required: true },
  { pageName: 'targets', required: false },
  { pageName: 'activityLevel', required: true },
];

export interface OnboardingInfoData {
  title: string;
  content: string;
}

/**
 * Bottom-sheet info items (title, description, details, examples) for onboarding info modals.
 */
export interface OnboardingBottomSheetDataItem {
  title: string;
  description: string;
  details?: string[];
  examples?: string[];
}

export const OnboardingBottomSheetData: Record<string, OnboardingBottomSheetDataItem> = {
  goals: {
    title: 'Fitness Goals',
    description: 'Setting clear goals helps you stay motivated and track your progress effectively.',
    details: [
      'Weight Loss: Focus on creating a sustainable calorie deficit.',
      'Muscle Gain: Combine strength training with adequate protein and calorie surplus.',
      'Maintenance: Balance your calorie intake with your activity level.',
      'Be specific and set realistic timelines for your goals.',
      'Review and adjust your goals regularly based on your progress.',
    ],
  },
  fitnessLevel: {
    title: 'Fitness Level',
    description: 'Your fitness level determines the appropriate intensity and complexity of your workouts.',
    details: [
      'Beginner: New to fitness or returning after a long break. Start with basic exercises and lower intensity.',
      'Intermediate: Regular exercise experience. Can handle moderate intensity and more complex movements.',
      'Advanced: Extensive training experience. Can perform high-intensity workouts and advanced exercises.',
      'Choose workouts that match your current level to prevent injury and ensure progress.',
      'Gradually progress to more challenging workouts as you improve.',
    ],
  },
  activityLevel: {
    title: 'Activity Level',
    description: 'Your daily activity level affects your total calorie needs and workout recommendations.',
    details: [
      'Sedentary: Little to no exercise, desk job. BMR × 1.2',
      'Lightly Active: Light exercise 1-3 days/week. BMR × 1.375',
      'Moderately Active: Moderate exercise 3-5 days/week. BMR × 1.55',
      'Very Active: Hard exercise 6-7 days/week. BMR × 1.725',
      'Extra Active: Very hard exercise, physical job. BMR × 1.9',
    ],
  },
};

export const onboardingInfoData: Record<string, OnboardingInfoData> = {
  name: {
    title: 'Why we need your name',
    content: 'Your name helps us personalize your fitness journey. We\'ll use it to create a tailored experience just for you.',
  },
  dateOfBirth: {
    title: 'Why we need your date of birth',
    content: 'Your age helps us calculate your Basal Metabolic Rate (BMR) and create age-appropriate workout recommendations for optimal results.',
  },
  sex: {
    title: 'Why we need this information',
    content: 'Biological sex affects metabolism and muscle composition. This helps us calculate accurate BMR and create personalized fitness plans.',
  },
  height: {
    title: 'Why we need your height',
    content: 'Height is essential for calculating your BMI and creating personalized workout and nutrition plans tailored to your body composition.',
  },
  weight: {
    title: 'Why we need your weight',
    content: 'Weight is essential for calculating your BMI, BMR, and creating personalized workout and nutrition plans tailored to your body.',
  },
  goals: {
    title: 'Why we need your goals',
    content: 'Your goals help us create personalized workout and nutrition plans tailored to what you want to achieve.',
  },
  targets: {
    title: 'Why we need your targets',
    content: 'Setting targets helps us create a realistic timeline and adjust your plan as you progress toward your goals.',
  },
  workoutTime: {
    title: 'Why we need your preferred workout time',
    content: 'Knowing when you prefer to work out helps us schedule your workouts and send timely reminders to keep you motivated and consistent.',
  },
  fitnessLevel: {
    title: 'Why we need your fitness level',
    content: 'Your fitness level helps us create workouts that match your current abilities, ensuring you progress safely and effectively.',
  },
  activityLevel: {
    title: 'Why we need your activity level',
    content: 'Your daily activity level is crucial for calculating your Total Daily Energy Expenditure (TDEE) and BMR, helping us create accurate calorie and nutrition recommendations.',
  },
  foodPreferences: {
    title: 'Why we need your preferences',
    content: 'Your preferences help us customize meal plans and workout schedules that fit your lifestyle and dietary needs.',
  },
  medicalEmergency: {
    title: 'Why we need this information',
    content: 'This information helps us customize your workout and nutrition plans to ensure your safety and well-being. You can skip this step if you don\'t have any medical conditions or allergies.',
  },
};
