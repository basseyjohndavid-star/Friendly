import { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { io, type Socket } from "socket.io-client";

import AppHeader, { HeaderButton } from "../../components/AppHeader";
import Avatar from "../../components/chat/Avatar";
import Composer from "../../components/chat/Composer";
import MessageList from "../../components/chat/MessageList";
import { DAY_MS, type ChatMessage } from "../../components/chat/types";
import { State } from "../../components/Screen";
import { API_URL, getMessages, getToken, getUserId, type ServerMessage } from "../../lib/api";
import { useThemeColors } from "../../lib/theme";

type Props = { conversationId: string; onBack: () => void; onCall: () => void };

/** A one-to-one text chat. Messages arrive over the socket; history is re-read after every reconnect. */
export default function Conversation({ conversationId, onBack, onCall }: Props) {
  const colors = useThemeColors();
  const socket = useRef<Socket | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [name, setName] = useState<string | null>(null);
  const [ended, setEnded] = useState(false);
  const [online, setOnline] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fromServer = (m: ServerMessage): ChatMessage => ({
    id: m.id,
    clientKey: m.clientKey,
    text: m.text,
    at: Date.parse(m.createdAt),
    mine: m.sender === getUserId(),
    status: "sent",
  });

  // A stored message replaces the pending copy that has the same key.
  const merge = (incoming: ChatMessage[]) =>
    setMessages((current) => {
      const byKey = new Map(current.map((m) => [m.clientKey || m.id, m]));
      for (const m of incoming) byKey.set(m.clientKey || m.id, m);
      return [...byKey.values()].filter((m) => m.at > Date.now() - DAY_MS).sort((a, b) => a.at - b.at);
    });

  useEffect(() => {
    let closed = false;
    const load = () =>
      getMessages(conversationId).then(
        (data) => {
          if (closed) return;
          setName(data.name);
          setEnded(data.ended);
          setError(null);
          merge(data.messages.map(fromServer));
        },
        (e: Error) => !closed && setError(e.message),
      );

    const next = io(new URL(API_URL).origin, { auth: { token: getToken() } });
    socket.current = next;
    next.on("connect", () => {
      setOnline(true);
      // Read history once we are in the room, so nothing falls between the two.
      next.emit("join-conversation", conversationId, load);
    });
    next.on("disconnect", () => setOnline(false));
    next.on("connect_error", () => setOnline(false));
    next.on("receive-message", (m: ServerMessage & { conversationId: string }) => {
      if (m.conversationId === conversationId) merge([fromServer(m)]);
    });
    load();

    // Drop messages from the screen as they expire.
    const expiry = setInterval(() => merge([]), 60000);
    return () => {
      closed = true;
      clearInterval(expiry);
      next.disconnect();
    };
  }, [conversationId]);

  const deliver = (message: ChatMessage) => {
    merge([{ ...message, status: "sending" }]);
    const fail = () =>
      setMessages((current) =>
        current.map((m) => (m.clientKey === message.clientKey && m.status === "sending" ? { ...m, status: "failed" } : m)),
      );
    if (!socket.current?.connected) return fail();
    socket.current
      .timeout(10000)
      .emit(
        "send-message",
        { conversationId, text: message.text, clientIdempotencyKey: message.clientKey },
        (timedOut: Error | null, reply?: { ok: boolean; id?: string }) => {
          if (timedOut || !reply?.ok) return fail();
          setMessages((current) =>
            current.map((m) => (m.clientKey === message.clientKey ? { ...m, id: reply.id!, status: "sent" } : m)),
          );
        },
      );
  };

  const send = (text: string) => {
    const key = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    deliver({ id: key, clientKey: key, text, at: Date.now(), mine: true });
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <AppHeader
        title={name ?? "Conversation"}
        subtitle={online ? (ended ? "Conversation ended" : "Text chat") : "Waiting for connection…"}
        onBack={onBack}
        leading={name ? <Avatar name={name} size={38} /> : null}
        trailing={ended ? null : <HeaderButton icon="call" label="Voice call" onPress={onCall} />}
      />
      {name === null && !messages.length ? (
        <State loading={!error} title={error ? "Could not open this chat" : undefined} text={error ?? undefined} />
      ) : (
        <>
          <MessageList
            messages={messages}
            notice="Messages disappear after 24 hours. People can still take screenshots."
            onRetry={deliver}
          />
          {error ? <Text style={[styles.error, { color: colors.destructive }]}>{error}</Text> : null}
          <Composer onSend={send} disabled={ended} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, minHeight: 0 },
  error: { textAlign: "center", padding: 8 },
});
