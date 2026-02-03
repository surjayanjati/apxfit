/**
 * Flex Mantra - Fitness App
 * @format
 */

import React, { useEffect, useState } from "react";
import { StatusBar } from "react-native";
import { Provider } from "react-redux";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Toast from "react-native-toast-message";
import { AppNavigator } from "./src/navigation/AppNavigator";
import { toastConfig } from "./src/Modules/CustomToast";
import { store } from "./src/store";
import { loadUserFromStorage, setupUserPersist } from "./src/store/persistUser";
import { setUser } from "./src/store/userSlice";

function App(): React.JSX.Element {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const user = await loadUserFromStorage();
      if (user) store.dispatch(setUser(user));
      setupUserPersist(store);
      setReady(true);
    })();
  }, []);

  if (!ready) return null;

  return (
    <Provider store={store}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
          <AppNavigator />
          <Toast config={toastConfig} />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </Provider>
  );
}

export default App;
