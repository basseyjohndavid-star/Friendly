import { useEffect } from "react";
import { Platform } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import SignupScreen from "./components/SignupScreen";

function useWebInputReset() {
  useEffect(() => {
    if (Platform.OS !== "web") return;

    const doc = (globalThis as any).document;
    if (!doc?.head) return;

    const style = doc.createElement("style");
    style.setAttribute("data-freendly", "input-reset");
    style.textContent =
      "input:focus, textarea:focus { outline: none !important; }" +
      "input::placeholder, textarea::placeholder { opacity: 1; }" +
      "input, textarea, button { -webkit-tap-highlight-color: transparent; }";
    doc.head.appendChild(style);

    return () => {
      style.remove();
    };
  }, []);
}

export default function App() {
  useWebInputReset();

  return (
    <SafeAreaProvider>
      <SignupScreen />
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}
