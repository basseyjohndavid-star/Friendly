import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useThemeColors } from "../lib/theme";
import Icon, { type IconName } from "./Icon";

export const TABS: { path: string; label: string; icon: IconName }[] = [
  { path: "/chats", label: "Chats", icon: "chats" },
  { path: "/groups", label: "Groups", icon: "groups" },
  { path: "/queue", label: "Find", icon: "find" },
  { path: "/stories", label: "Stories", icon: "stories" },
  { path: "/me", label: "You", icon: "you" },
];

type Props = { active: string; teen: boolean; onNavigate: (to: string) => void };

export default function TabBar({ active, teen, onNavigate }: Props) {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();

  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.bar,
        { backgroundColor: colors.card, borderTopColor: colors.border, paddingBottom: Math.max(insets.bottom, 6) },
      ]}
    >
      {TABS.filter((tab) => !(teen && tab.path === "/stories")).map((tab) => {
        const selected = tab.path === active;
        const color = selected ? colors.primary : colors.mutedForeground;
        return (
          <Pressable
            key={tab.path}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            aria-selected={selected}
            onPress={() => onNavigate(tab.path)}
            style={styles.tab}
          >
            <View style={[styles.pill, selected && { backgroundColor: colors.secondary }]}>
              <Icon name={tab.icon} color={color} size={22} />
            </View>
            <Text style={[styles.label, { color, fontWeight: selected ? "700" : "500" }]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: "row", justifyContent: "center", borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 6 },
  tab: { flex: 1, maxWidth: 144, alignItems: "center", gap: 2, minHeight: 48 },
  pill: { paddingHorizontal: 16, paddingVertical: 3, borderRadius: 14 },
  label: { fontSize: 12, lineHeight: 16 },
});
