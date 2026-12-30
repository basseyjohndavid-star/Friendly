import { useEffect, useState } from "react";
import { Platform, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import Landing from "./src/pages/Landing";
import Register from "./src/pages/Register";
import VoiceCall from "./src/pages/VoiceCall";
import Queue from "./src/pages/Queue";
import Chats from "./src/pages/Chats";
import Conversation from "./src/pages/Conversation";
import Groups from "./src/pages/Groups";
import GroupChat from "./src/pages/GroupChat";
import Stories from "./src/pages/Stories";
import Profile from "./src/pages/Profile";
import Settings from "./src/pages/Settings";
import SignupScreen from "./components/SignupScreen";
import TabBar, { TABS } from "./components/TabBar";

// Screens that need a login.
const PRIVATE = ["/chats", "/chat", "/groups", "/group", "/queue", "/call", "/stories", "/me", "/settings"];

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

function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem("freendly_token");
  } catch {
    return null;
  }
}

export default function App() {
  useWebInputReset();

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

  const navigate = (to: string) => {
    if (typeof window !== "undefined") {
      window.history.pushState({}, "", to);
      setPath(window.location.pathname);
    }
  };

  const handleAuthSuccess = (token?: string) => {
    if (token && typeof window !== "undefined") {
      try {
        window.localStorage.setItem("freendly_token", token);
      } catch {
        // ignore storage failures
      }
    }
    navigate("/queue");
  };

  const token = getStoredToken();

  const param = (name: string) =>
    typeof window === "undefined" ? "" : new URLSearchParams(window.location.search).get(name) ?? "";

  const renderScreen = () => {
    if (!token && PRIVATE.includes(path)) {
      return <SignupScreen key="login" startInLogin onAuthSuccess={handleAuthSuccess} />;
    }
    switch (path) {
      case "/":
      case "/landing":
        return (
          <Landing
            signedIn={!!token}
            onSignUp={() => navigate(token ? "/queue" : "/signup")}
            onLogIn={() => navigate("/login")}
          />
        );
      case "/signup":
        return <SignupScreen key="signup" onAuthSuccess={handleAuthSuccess} />;
      case "/login":
        return <SignupScreen key="login" startInLogin onAuthSuccess={handleAuthSuccess} />;
      case "/register":
        return <Register onRegistered={() => navigate("/queue")} />;
      case "/queue":
        return <Queue onMatched={(id) => navigate(`/chat?conversation=${id}`)} />;
      case "/call":
        return (
          <VoiceCall
            onFindAnother={() => navigate("/queue")}
            onBackToChat={() => navigate(`/chat?conversation=${param("conversation")}`)}
          />
        );
      case "/chats":
        return <Chats onNavigate={navigate} />;
      case "/chat":
        return (
          <Conversation
            key={param("conversation")}
            conversationId={param("conversation")}
            onBack={() => navigate("/chats")}
            onCall={() => navigate(`/call?conversation=${param("conversation")}`)}
          />
        );
      case "/groups":
        return <Groups onNavigate={navigate} />;
      case "/group":
        return <GroupChat key={param("id")} groupId={param("id")} onBack={() => navigate("/groups")} />;
      case "/stories":
        return <Stories />;
      case "/me":
        return <Profile onNavigate={navigate} />;
      case "/settings":
        return <Settings onBack={() => navigate("/me")} />;
      default:
        return <SignupScreen onAuthSuccess={handleAuthSuccess} />;
    }
  };

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1, minHeight: 0 }}>{renderScreen()}</View>
      {token && TABS.some((tab) => tab.path === path) ? <TabBar active={path} onNavigate={navigate} /> : null}
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}