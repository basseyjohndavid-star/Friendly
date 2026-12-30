import { View, Text, StyleSheet } from "react-native";

import ChatListItem from "../../components/chat/ChatListItem";
import Screen from "../../components/Screen";
import { useThemeColors } from "../../lib/theme";
import { SAMPLE_GROUPS } from "./sampleGroups";

export default function Groups({ onNavigate }: { onNavigate: (to: string) => void }) {
  const colors = useThemeColors();
  return (
    <Screen title="Groups">
      <View style={[styles.banner, { backgroundColor: colors.secondary }]}>
        <Text style={[styles.text, { color: colors.secondaryForeground }]}>
          Preview: group chats are not live yet. These are examples, and nothing you type is sent.
        </Text>
      </View>
      {SAMPLE_GROUPS.map((g) => (
        <ChatListItem
          key={g.id}
          name={g.name}
          preview={`${g.messages.at(-1)!.author ?? "You"}: ${g.messages.at(-1)!.text}`}
          time="Example"
          onPress={() => onNavigate(`/group?id=${g.id}`)}
        />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  banner: { margin: 12, padding: 12, borderRadius: 8 },
  text: { fontSize: 14, lineHeight: 20 },
});
