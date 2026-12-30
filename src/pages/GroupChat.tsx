import { useState } from "react";
import { StyleSheet, View } from "react-native";

import AppHeader from "../../components/AppHeader";
import Avatar from "../../components/chat/Avatar";
import Composer from "../../components/chat/Composer";
import MessageList from "../../components/chat/MessageList";
import { SAMPLE_GROUPS } from "./sampleGroups";

/** Preview of the group chat layout. There is no group backend: messages stay on this screen. */
export default function GroupChat({ groupId, onBack }: { groupId: string; onBack: () => void }) {
  const group = SAMPLE_GROUPS.find((g) => g.id === groupId) ?? SAMPLE_GROUPS[0];
  const [messages, setMessages] = useState(group.messages);

  return (
    <View style={styles.screen}>
      <AppHeader
        title={group.name}
        subtitle={group.members.join(", ")}
        onBack={onBack}
        leading={<Avatar name={group.name} size={38} />}
      />
      <MessageList messages={messages} notice="Preview only. Nothing you type here is sent to anyone." />
      <Composer
        onSend={(text) => setMessages((m) => [...m, { id: String(Date.now()), text, at: Date.now(), mine: true }])}
      />
    </View>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1, minHeight: 0 } });
