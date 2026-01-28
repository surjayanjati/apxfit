# How Toast Singleton Pattern Works Internally

## Component Hierarchy

```
App.tsx
├── AppNavigator (NavigationContainer)
│   └── Stack.Navigator
│       ├── LoginScreen (renders when navigated to)
│       ├── OnboardingScreen (renders when navigated to)
│       └── ... (other screens)
└── Toast (renders ONCE, stays mounted)
```

## Internal Mechanism (Simplified)

### Step 1: Initial Mount (One-time, when App.tsx first renders)

```typescript
// Inside react-native-toast-message library (simplified):
class ToastComponent extends React.Component {
  componentDidMount() {
    // Store reference to THIS instance globally
    Toast._singletonRef = this;  // ← Singleton registration
  }
  
  render() {
    // Renders toast UI (hidden by default)
    return this.state.visible ? <ToastView /> : null;
  }
}
```

**What happens:**
- `<Toast />` mounts in App.tsx
- It stores a reference to itself in `Toast._singletonRef`
- This happens **ONCE** when the app starts
- Toast is now "registered" and ready to receive commands

### Step 2: Screen Renders (LoginScreen, OnboardingScreen, etc.)

```typescript
// When LoginScreen renders:
export const LoginScreen = () => {
  // Component renders, state updates, etc.
  // ...
}

// What happens to Toast?
// → NOTHING! Toast does NOT re-render
// → Toast._singletonRef stays the same (static reference)
// → No connection between screen renders and Toast
```

**Why Toast doesn't re-render:**
1. **No props connection**: Screens don't pass props to Toast
2. **No shared state**: Screens and Toast have separate state
3. **Sibling components**: They're siblings, not parent-child
4. **Static reference**: `Toast._singletonRef` doesn't change

### Step 3: When You Call showErrorToast()

```typescript
// In LoginScreen:
showErrorToast('Error', 'Login failed');

// What happens internally:
export const showErrorToast = (message, description) => {
  Toast.show({  // ← Imperative call
    type: 'error',
    text1: message,
    text2: description,
  });
};

// Inside Toast.show() (simplified):
Toast.show = (options) => {
  // Access the stored singleton reference
  const toastInstance = Toast._singletonRef;
  
  // Directly update that instance's state
  toastInstance.setState({
    visible: true,
    type: options.type,
    text1: options.text1,
    text2: options.text2,
  });
  
  // This triggers ONLY Toast component to re-render
  // LoginScreen does NOT re-render
};
```

## Key Points

### ✅ What DOES happen:
- Toast component re-renders when `Toast.show()` is called
- Only the Toast UI updates (shows/hides)
- Singleton reference stays the same (static)

### ❌ What does NOT happen:
- Toast does NOT re-render when screens render
- Screens do NOT re-render when Toast shows
- No Context API involved
- No prop drilling
- No shared state updates

## Visual Timeline

```
Time 0: App.tsx renders
  → <Toast /> mounts
  → Toast._singletonRef = <Toast instance>
  → Toast renders (hidden)

Time 1: User navigates to LoginScreen
  → LoginScreen renders
  → Toast does NOT re-render (still hidden)
  → No connection between them

Time 2: User submits login form
  → showErrorToast() called
  → Toast.show() accesses Toast._singletonRef
  → toastInstance.setState({ visible: true, ... })
  → ONLY Toast re-renders (becomes visible)
  → LoginScreen does NOT re-render

Time 3: Toast auto-hides after 3 seconds
  → Toast.setState({ visible: false })
  → ONLY Toast re-renders (becomes hidden)
  → LoginScreen still does NOT re-render
```

## Why This is Efficient

1. **Isolated Updates**: Only Toast updates, not entire app
2. **No Re-render Cascade**: Screen renders don't trigger Toast
3. **Direct State Update**: Uses imperative API, not React's normal flow
4. **Static Reference**: Singleton ref doesn't change, no overhead
5. **No Context Overhead**: No Provider/Consumer, no Context value updates

## Summary

- **Toast renders ONCE** when App.tsx mounts
- **Screens render independently** - they don't affect Toast
- **Toast only re-renders** when `Toast.show()` or `Toast.hide()` is called
- **No connection** between screen renders and Toast renders
- **Singleton pattern** = one instance, accessed via static reference
