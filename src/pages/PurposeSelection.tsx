import { Pressable, StyleSheet, Text, View } from "react-native";

import { Button, Header, Screen } from "../../components/ui";
import { space, useThemeColors } from "../../lib/theme";

export const PURPOSES = [
  { key: "talk", label: "Just talk", description: "Relaxed conversation, no pressure." },
  { key: "friends", label: "Make friends", description: "Meet people you might talk to again." },
  { key: "deep", label: "Deep conversation", description: "Big ideas, life, the meaningful stuff." },
  { key: "listen", label: "Need someone to listen", description: "Get something off your chest." },
  { key: "fun", label: "Entertainment", description: "Jokes, games and good vibes." },
  { key: "lounge", label: "Nigerian Lounge", description: "Chat with people from home." },
] as const;

export type PurposeKey = (typeof PURPOSES)[number]["key"] | "random";

export function purposeLabel(key: PurposeKey | null): string {
  if (!key || key === "random") return "Random match";
  return PURPOSES.find((p) => p.key === key)?.label ?? "Random match";
}

export default function PurposeSelection({
  selected,
  onSelect,
  onBack,
}: {
  selected: PurposeKey | null;
  onSelect: (purpose: PurposeKey) => void;
  onBack: () => void;
}) {
  const colors = useThemeColors();

  return (
    <Screen footer={<Button label="Skip — match me with anyone" variant="ghost" onPress={() => onSelect("random")} />}>
      <Header title="What are you here for?" subtitle="We'll match you with someone looking for the same thing." onBack={onBack} />
      <View accessibilityRole="radiogroup" style={styles.list}>
        {PURPOSES.map((item) => {
          const isSelected = selected === item.key;
          return (
            <Pressable
              key={item.key}
              accessibilityRole="radio"
              accessibilityState={{ checked: isSelected }}
              onPress={() => onSelect(item.key)}
              style={({ pressed }) => [
                styles.option,
                {
                  backgroundColor: isSelected ? colors.secondary : colors.card,
                  borderColor: isSelected ? colors.primary : colors.border,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Text style={[styles.optionLabel, { color: colors.foreground }]}>{item.label}</Text>
              <Text style={[styles.optionDesc, { color: colors.mutedForeground }]}>{item.description}</Text>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: space.item },
  option: { borderWidth: 1, borderRadius: 16, padding: space.inset, gap: space.inline },
  optionLabel: { fontSize: 17, fontWeight: "600" },
  optionDesc: { fontSize: 14, lineHeight: 20 },
});
