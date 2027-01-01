import { useEffect, useState } from "react";
import { StyleSheet, Text } from "react-native";

import ChatListItem from "../../components/chat/ChatListItem";
import { clock, dayLabel } from "../../components/chat/types";
import Screen, { Button, State } from "../../components/Screen";
import { getConversations, type ConversationSummary } from "../../lib/api";
import { useThemeColors } from "../../lib/theme";

export default function Chats({ teen, onNavigate }: { teen: boolean; onNavigate: (to: string) => void }) {
  const colors = useThemeColors();
  const [chats, setChats] = useState<ConversationSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    const load = async () => {
      try {
        const { conversations } = await getConversations();
        if (stopped) return;
        setChats(conversations);
        setError(null);
      } catch (e) {
        if (!stopped) setError((e as Error).message);
      }
      if (!stopped) timer = setTimeout(load, 10000);
    };
    load();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, []);

  const time = (iso: string) => {
    const at = Date.parse(iso);
    return dayLabel(at) === "Today" ? clock(at) : dayLabel(at) === "Yesterday" ? "Yesterday" : new Date(at).toLocaleDateString();
  };

  return (
    <Screen title={teen ? "Teen home" : "Chats"}>
      {teen ? (
        <Text style={[styles.banner, { backgroundColor: colors.secondary, color: colors.secondaryForeground }]}>
          You only meet other people aged 13 to 17. Voice calls and stories are off. If something feels wrong, open the
          chat menu to report or block, and tell an adult you trust.
        </Text>
      ) : null}
      {!chats ? (
        error ? <State title="Could not load your chats" text={`${error}. Trying again.`} /> : <State loading />
      ) : chats.length === 0 ? (
        <State
          title="No conversations yet"
          text="Find someone to talk to and your chat appears here."
          action={<Button label="Find someone" onPress={() => onNavigate("/queue")} />}
        />
      ) : (
        chats.map((c) => (
          <ChatListItem
            key={c.id}
            name={c.name}
            preview={
              c.endedAt ? "Ended" : c.lastText ? `${c.lastMine ? "Delivered" : "Received"}: ${c.lastText}` : "Say hello"
            }
            mark={c.endedAt || !c.lastText ? undefined : c.lastMine ? "sent" : "new"}
            time={time(c.lastAt ?? c.createdAt)}
            onPress={() => onNavigate(`/chat?conversation=${c.id}`)}
          />
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({ banner: { margin: 12, padding: 12, borderRadius: 10, fontSize: 14, lineHeight: 20 } });
