import { useEffect, useState } from "react";
import { Platform } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import SignupScreen from "./components/SignupScreen";
import { useAppColorScheme } from "./lib/theme";
import AgeGate from "./src/pages/AgeGate";
import Conversation from "./src/pages/Conversation";
import Landing from "./src/pages/Landing";
import ModerationConsole from "./src/pages/ModerationConsole";
import Profile, { type ProfileData } from "./src/pages/Profile";
import PurposeSelection, { purposeLabel, type PurposeKey } from "./src/pages/PurposeSelection";
import Queue from "./src/pages/Queue";
import Reconnect from "./src/pages/Reconnect";
import Register from "./src/pages/Register";
import Settings from "./src/pages/Settings";
import Stories, { type Story } from "./src/pages/Stories";
import UsernameAvatar from "./src/pages/UsernameAvatar";
import Verification from "./src/pages/Verification";
import VoiceCall from "./src/pages/VoiceCall";

const TOKEN_KEY = "freendly_token";
const isWeb = Platform.OS === "web";

function useWebInputReset() {
  useEffect(() => {
    if (!isWeb) return;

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

// localStorage only exists on web; native keeps the token in memory until a secure store is added.
let memoryToken: string | null = null;
const tokenStore = {
  get(): string | null {
    if (!isWeb) return memoryToken;
    try {
      return window.localStorage.getItem(TOKEN_KEY);
    } catch {
      return memoryToken;
    }
  },
  set(token: string | null) {
    memoryToken = token;
    if (!isWeb) return;
    try {
      if (token) window.localStorage.setItem(TOKEN_KEY, token);
      else window.localStorage.removeItem(TOKEN_KEY);
    } catch {
      // storage can be unavailable (private mode); the in-memory token still works
    }
  },
};

function currentWebPath(): string {
  return isWeb ? window.location.pathname || "/" : "/";
}

/** Tiny router: browser history on web, an in-memory stack on iOS/Android. */
function useRouter() {
  const [stack, setStack] = useState<string[]>(() => [currentWebPath()]);
  const path = stack[stack.length - 1];

  useEffect(() => {
    if (!isWeb) return;
    const onPop = () => setStack([currentWebPath()]);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = (to: string, { replace = false } = {}) => {
    if (isWeb) {
      if (replace) window.history.replaceState({}, "", to);
      else window.history.pushState({}, "", to);
    }
    setStack((prev) => (replace ? [...prev.slice(0, -1), to] : [...prev, to]));
  };

  const goBack = (fallback = "/") => {
    if (stack.length > 1) {
      if (isWeb) window.history.back();
      else setStack((prev) => prev.slice(0, -1));
    } else {
      navigate(fallback, { replace: true });
    }
  };

  return { path, navigate, goBack };
}

export default function App() {
  useWebInputReset();
  const scheme = useAppColorScheme();
  const { path, navigate, goBack } = useRouter();

  const [token, setToken] = useState<string | null>(() => tokenStore.get());
  const [profile, setProfile] = useState<ProfileData>({ displayName: "", bio: "" });
  const [purpose, setPurpose] = useState<PurposeKey | null>(null);
  const [stories, setStories] = useState<Story[]>([]);

  const handleAuthSuccess = (nextToken?: string) => {
    if (nextToken) {
      tokenStore.set(nextToken);
      setToken(nextToken);
    }
    navigate("/age");
  };

  const logOut = () => {
    tokenStore.set(null);
    setToken(null);
    setProfile({ displayName: "", bio: "" });
    setPurpose(null);
    setStories([]);
    navigate("/", { replace: true });
  };

  const renderScreen = () => {
    switch (path) {
      case "/landing":
        return <Landing onGetStarted={() => navigate("/login")} />;
      case "/login":
        return <SignupScreen onAuthSuccess={handleAuthSuccess} />;
      case "/register":
        return <Register onRegistered={() => navigate("/age")} />;
      case "/age":
        return <AgeGate onContinue={() => navigate("/username")} onBack={() => goBack("/login")} />;
      case "/username":
        return (
          <UsernameAvatar
            initialName={profile.displayName}
            onContinue={(displayName) => {
              setProfile((p) => ({ ...p, displayName }));
              navigate("/verify");
            }}
            onBack={() => goBack("/age")}
          />
        );
      case "/verify":
        return <Verification onContinue={() => navigate("/purpose")} onBack={() => goBack("/username")} />;
      case "/purpose":
        return (
          <PurposeSelection
            selected={purpose}
            onSelect={(next) => {
              setPurpose(next);
              navigate("/queue");
            }}
            onBack={() => goBack("/queue")}
          />
        );
      case "/queue":
        return (
          <Queue
            purpose={purposeLabel(purpose)}
            onChangePurpose={() => navigate("/purpose")}
            onStartChat={() => navigate("/chat")}
            onJoinCall={() => navigate("/call")}
            onNavigate={(to) => navigate(to)}
          />
        );
      case "/chat":
        return <Conversation onEnd={() => navigate("/reconnect")} onCall={() => navigate("/call")} />;
      case "/reconnect":
        return <Reconnect onAccept={() => navigate("/queue", { replace: true })} onDecline={() => navigate("/queue", { replace: true })} />;
      case "/call":
        return <VoiceCall />;
      case "/stories":
        return (
          <Stories
            stories={stories}
            onPublish={(text) => setStories((prev) => [{ id: `${Date.now()}`, text, createdAt: Date.now() }, ...prev])}
            onBack={() => goBack("/queue")}
          />
        );
      case "/profile":
        return <Profile profile={profile} onSave={setProfile} onBack={() => goBack("/queue")} />;
      case "/settings":
        return (
          <Settings
            displayName={profile.displayName}
            onSaveDisplayName={(displayName) => setProfile((p) => ({ ...p, displayName }))}
            onLogOut={logOut}
            onBack={() => goBack("/queue")}
            onOpenModeration={() => navigate("/moderation")}
          />
        );
      case "/moderation":
        return <ModerationConsole onBack={() => goBack("/settings")} />;
      default:
        return token ? (
          <Landing onGetStarted={() => navigate("/queue")} />
        ) : (
          <SignupScreen onAuthSuccess={handleAuthSuccess} />
        );
    }
  };

  return (
    <SafeAreaProvider>
      {renderScreen()}
      <StatusBar style={scheme === "dark" ? "light" : "dark"} />
    </SafeAreaProvider>
  );
}
