import { useEffect, useState } from "react";

import ChatListItem from "../../components/chat/ChatListItem";
import { clock, dayLabel } from "../../components/chat/types";
import Screen, { Button, State } from "../../components/Screen";
import { getConversations, type ConversationSummary } from "../../lib/api";

export default function Chats({ onNavigate }: { onNavigate: (to: string) => void }) {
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
    <Screen title="Chats">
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
            preview={c.lastText ? `${c.lastMine ? "You: " : ""}${c.lastText}` : "No recent messages"}
            time={time(c.lastAt ?? c.createdAt)}
            onPress={() => onNavigate(`/chat?conversation=${c.id}`)}
          />
        ))
      )}
    </Screen>
  );
}
