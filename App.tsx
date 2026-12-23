import { useEffect, useState } from "react";
import { Platform } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import Landing from "./pages/Landing";
import Register from "./pages/Register";
import VoiceCall from "./pages/VoiceCall";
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

  // simple client‑side router for the web build
  const [path, setPath] = useState("/");

  useEffect(() => {
    const updatePath = () => {
      setPath(window.location.pathname || "/");
    };
    updatePath();
    window.addEventListener("popstate", updatePath);
    return () => {
      window.removeEventListener("popstate", updatePath);
    };
  }, []);

  const renderScreen = () => {
    switch (path) {
      case "/":
        return <Landing />;
      case "/register":
        return <Register />;
      case "/call":
        return <VoiceCall />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaProvider>
      {renderScreen()}
      <SignupScreen />
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}