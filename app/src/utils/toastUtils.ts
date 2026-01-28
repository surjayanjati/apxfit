import Toast from 'react-native-toast-message';

export type ToastType = 'success' | 'error' | 'info';

interface ShowToastOptions {
  type: ToastType;
  message: string;
  description?: string;
  duration?: number;
}

/**
 * Show a toast notification
 * 
 * INTERNAL MECHANISM EXPLAINED:
 * 
 * 1. SINGLETON REGISTRATION (One-time, when App.tsx renders):
 *    - <Toast /> component mounts in App.tsx
 *    - Inside Toast component's useEffect/componentDidMount:
 *      - It calls: Toast._ref = this (stores reference to itself)
 *      - This happens ONCE when App.tsx first renders
 * 
 * 2. SCREEN RENDERS (LoginScreen, OnboardingScreen, etc.):
 *    - When LoginScreen renders → Toast does NOT re-render
 *    - When OnboardingScreen renders → Toast does NOT re-render
 *    - Toast component is completely isolated from screen renders
 *    - The singleton reference stays the same, no updates needed
 * 
 * 3. WHEN YOU CALL showErrorToast():
 *    - Toast.show() accesses the stored singleton reference
 *    - Directly calls: Toast._ref.setState({ visible: true, ... })
 *    - This triggers ONLY the Toast component to re-render
 *    - Your screen components (LoginScreen, etc.) do NOT re-render
 * 
 * 4. WHY IT DOESN'T RE-RENDER WITH SCREENS:
 *    - Toast component is a sibling to AppNavigator, not a child
 *    - Screen renders don't affect Toast because:
 *      a) No props passed from screens to Toast
 *      b) No shared state between screens and Toast
 *      c) Toast manages its own isolated state
 *      d) Singleton reference is static (doesn't change)
 * 
 * 5. VISUAL HIERARCHY:
 *    App.tsx
 *    ├── AppNavigator (screens render here)
 *    │   ├── LoginScreen (renders independently)
 *    │   ├── OnboardingScreen (renders independently)
 *    │   └── ... (other screens)
 *    └── Toast (renders independently, only updates when Toast.show() called)
 * 
 * @param options - Toast options
 */
export const showToast = (options: ShowToastOptions) => {
  const { type, message, description, duration = 3000 } = options;
  
  // This accesses the singleton reference stored during Toast mount
  // It does NOT cause any screen components to re-render
  Toast.show({
    type,
    text1: message,
    text2: description,
    visibilityTime: duration,
    position: 'top',
    topOffset: 60,
  });
};

/**
 * Show success toast
 * @param message - Main message to display
 * @param description - Optional description text
 */
export const showSuccessToast = (message: string, description?: string) => {
  showToast({ type: 'success', message, description });
};

/**
 * Show error toast
 * @param message - Main error message to display
 * @param description - Optional error description text
 */
export const showErrorToast = (message: string, description?: string) => {
  showToast({ type: 'error', message, description });
};

/**
 * Show info toast
 * @param message - Main info message to display
 * @param description - Optional info description text
 */
export const showInfoToast = (message: string, description?: string) => {
  showToast({ type: 'info', message, description });
};
