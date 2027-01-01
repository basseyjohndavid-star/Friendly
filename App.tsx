import { useCallback, useEffect, useState } from "react";
import { Platform, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import AgeGate from "./src/pages/AgeGate";
import Chats from "./src/pages/Chats";
import Conversation from "./src/pages/Conversation";
import Groups from "./src/pages/Groups";
import GroupChat from "./src/pages/GroupChat";
import Landing from "./src/pages/Landing";
import Onboarding from "./src/pages/Onboarding";
import Profile from "./src/pages/Profile";
import PurposeSelection from "./src/pages/PurposeSelection";
import Queue from "./src/pages/Queue";
import Settings from "./src/pages/Settings";
import Stories from "./src/pages/Stories";
import VoiceCall from "./src/pages/VoiceCall";
import IncomingCall from "./components/call/IncomingCall";
import Screen, { Button, State } from "./components/Screen";
import SignupScreen from "./components/SignupScreen";
import TabBar, { TABS } from "./components/TabBar";
import { getMe, getToken, type Profile as Me } from "./lib/api";

// Screens that need a login.
const PRIVATE = ["/welcome", "/chats", "/chat", "/groups", "/group", "/queue", "/call", "/stories", "/me", "/settings", "/preferences"];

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

  const [path, setPath] = useState("/");
  const [me, setMe] = useState<Me | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [dob, setDob] = useState("");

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

  const token = getToken();
  const reload = useCallback(
    () =>
      getMe().then(
        ({ user }) => {
          setLoadError(null);
          setMe(user);
        },
        (e: Error) => setLoadError(e.message),
      ),
    [],
  );
  useEffect(() => {
    if (token) reload();
    else setMe(null);
  }, [token, reload]);

  const handleAuthSuccess = (next?: string) => {
    if (next && typeof window !== "undefined") {
      try {
        window.localStorage.setItem("freendly_token", next);
      } catch {
        // ignore storage failures
      }
    }
    navigate("/queue");
  };

  const param = (name: string) =>
    typeof window === "undefined" ? "" : new URLSearchParams(window.location.search).get(name) ?? "";
  const login = <SignupScreen key="login" startInLogin onAuthSuccess={handleAuthSuccess} onStartSignup={() => navigate("/signup")} />;
  const teen = me?.ageGroup === "13-17";
  const needsSetup = !!me && (!me.username || !me.purpose);

  const renderScreen = () => {
    if (path === "/login") return login;
    if (path === "/signup") {
      return dob ? (
        <SignupScreen key="signup" initialDateOfBirth={dob} onAuthSuccess={handleAuthSuccess} />
      ) : (
        <AgeGate onPass={setDob} onBack={() => navigate("/")} />
      );
    }
    if (!PRIVATE.includes(path)) {
      return (
        <Landing
          signedIn={!!token}
          onSignUp={() => navigate(token ? "/queue" : "/signup")}
          onLogIn={() => navigate("/login")}
        />
      );
    }
    if (!token) return login;
    if (!me) {
      return (
        <Screen title="Freendly">
          <State loading={!loadError} text={loadError ?? undefined} action={loadError ? <Button label="Try again" onPress={reload} /> : null} />
        </Screen>
      );
    }
    if (needsSetup || path === "/welcome") return <Onboarding me={me} reload={reload} onDone={() => navigate("/queue")} />;

    switch (path) {
      case "/queue":
        return <Queue me={me} onMatched={(id) => navigate(`/chat?conversation=${id}`)} onEdit={() => navigate("/preferences")} />;
      case "/preferences":
        return (
          <Screen title="Preferences" onBack={() => navigate("/me")}>
            <PurposeSelection me={me} label="Save" onDone={() => reload().then(() => navigate("/me"))} />
          </Screen>
        );
      case "/call": {
        const group = param("group");
        return (
          <VoiceCall
            key={group || param("conversation")}
            groupId={group || undefined}
            conversationId={group ? undefined : param("conversation")}
            onBack={() => navigate(group ? `/group?id=${group}` : `/chat?conversation=${param("conversation")}`)}
          />
        );
      }
      case "/chat":
        return (
          <Conversation
            key={param("conversation")}
            conversationId={param("conversation")}
            teen={teen}
            onBack={() => navigate("/chats")}
            onCall={() => navigate(`/call?conversation=${param("conversation")}`)}
            onSkip={() => navigate("/queue")}
          />
        );
      case "/groups":
        return <Groups onNavigate={navigate} />;
      case "/group":
        return (
          <GroupChat
            key={param("id")}
            groupId={param("id")}
            onBack={() => navigate("/groups")}
            onCall={() => navigate(`/call?group=${param("id")}`)}
          />
        );
      case "/stories":
        return teen ? <Chats teen onNavigate={navigate} /> : <Stories />;
      case "/me":
        return <Profile onNavigate={navigate} />;
      case "/settings":
        return <Settings onBack={() => navigate("/me")} />;
      default:
        return <Chats teen={teen} onNavigate={navigate} />;
    }
  };

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1, minHeight: 0 }}>{renderScreen()}</View>
      {token && me && !needsSetup && !teen && path !== "/call" ? (
        <IncomingCall onOpen={(id) => navigate(`/call?conversation=${id}`)} />
      ) : null}
      {token && me && !needsSetup && TABS.some((tab) => tab.path === path) ? (
        <TabBar active={path} teen={teen} onNavigate={navigate} />
      ) : null}
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}
