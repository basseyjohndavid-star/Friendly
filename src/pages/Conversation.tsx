import { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { io, type Socket } from "socket.io-client";

import AppHeader, { HeaderButton } from "../../components/AppHeader";
import Avatar from "../../components/chat/Avatar";
import Composer from "../../components/chat/Composer";
import SnapList from "../../components/chat/SnapList";
import { DAY_MS, type ChatMessage } from "../../components/chat/types";
import ReportSheet from "../../components/ReportSheet";
import { Button, State } from "../../components/Screen";
import Sheet from "../../components/Sheet";
import { api, API_URL, getMessages, getToken, getUserId, type ServerMessage, type Thread } from "../../lib/api";
import { useThemeColors } from "../../lib/theme";

type Props = { conversationId: string; teen: boolean; onBack: () => void; onCall: () => void; onSkip: () => void };

/** A one-to-one text chat. Messages arrive over the socket; history is re-read after every reconnect. */
export default function Conversation({ conversationId, teen, onBack, onCall, onSkip }: Props) {
  const colors = useThemeColors();
  const socket = useRef<Socket | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [name, setName] = useState<string | null>(null);
  const [thread, setThread] = useState<Omit<Thread, "messages"> | null>(null);
  const [menu, setMenu] = useState(false);
  const [report, setReport] = useState<{ messageId?: string } | null>(null);
  const reload = useRef<() => void>(() => {});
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
          setThread(data);
          setError(null);
          merge(data.messages.map(fromServer));
        },
        (e: Error) => !closed && setError(e.message),
      );

    reload.current = load;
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
    next.on("conversation-changed", load);
    load();

    // Drop messages from the screen as they expire.
    const expiry = setInterval(() => merge([]), 60000);
    // The socket can miss events on a weak connection.
    const refresh = setInterval(load, 15000);
    return () => {
      clearInterval(refresh);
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

  const ended = !!thread?.ended;
  const base = `/conversations/${conversationId}`;
  const act = (action: "end" | "block" | "reconnect", then?: () => void) => {
    setMenu(false);
    api("POST", `${base}/${action}`).then(then ?? reload.current, (e: Error) => setError(e.message));
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <AppHeader
        title={name ?? "Conversation"}
        subtitle={online ? (ended ? "Conversation ended" : thread?.connected ? "Connected" : "Text chat") : "Waiting for connection…"}
        onBack={onBack}
        leading={name ? <Avatar name={name} size={38} /> : null}
        trailing={
          <>
            {ended || teen ? null : <HeaderButton icon="call" label="Voice call" onPress={onCall} />}
            <HeaderButton icon="more" label="Chat options" onPress={() => setMenu(true)} />
          </>
        }
      />
      {name === null && !messages.length ? (
        <State loading={!error} title={error ? "Could not open this chat" : undefined} text={error ?? undefined} />
      ) : (
        <>
          <SnapList
            messages={messages}
            name={name ?? "Them"}
            notice="Messages disappear within 24 hours. People can still take screenshots."
            onRetry={deliver}
            onHold={(m) => setReport({ messageId: m.id })}
          />
          {error ? <Text style={[styles.error, { color: colors.destructive }]}>{error}</Text> : null}
          {ended ? (
            <View style={[styles.ended, { borderTopColor: colors.border }]}>
              <Text style={[styles.centre, { color: colors.foreground }]}>
                {thread?.reconnectRequested
                  ? "You asked to reconnect. The chat reopens only if they ask too. They are not told you asked."
                  : "This conversation has ended. It reopens only if you both ask to reconnect."}
              </Text>
              {thread?.reconnectRequested ? null : <Button label="Ask to reconnect" onPress={() => act("reconnect")} />}
              <Button quiet label="Find someone else" onPress={onSkip} />
            </View>
          ) : (
            <Composer onSend={send} placeholder="Send a chat" />
          )}
        </>
      )}
      {menu ? (
        <Sheet title={name ?? "Chat options"} onClose={() => setMenu(false)}>
          {ended ? null : (
            <>
              <Button label="Skip to someone else" onPress={() => act("end", onSkip)} />
              <Button quiet label="End conversation" onPress={() => act("end")} />
            </>
          )}
          <Button
            quiet
            label="Report"
            onPress={() => {
              setMenu(false);
              setReport({});
            }}
          />
          <Button quiet label="Block and leave" onPress={() => act("block", onBack)} />
        </Sheet>
      ) : null}
      {report ? <ReportSheet path={`${base}/report`} extra={report} onClose={() => setReport(null)} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, minHeight: 0 },
  error: { textAlign: "center", padding: 8 },
  ended: { padding: 16, gap: 10, borderTopWidth: StyleSheet.hairlineWidth },
  centre: { textAlign: "center", fontSize: 14, lineHeight: 20 },
});
