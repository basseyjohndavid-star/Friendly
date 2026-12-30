import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { brand } from "../lib/theme";
import Icon, { type IconName } from "./Icon";

export function HeaderButton({ icon, label, onPress }: { icon: IconName; label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.button}>
      <Icon name={icon} color={brand.onHeader} />
    </Pressable>
  );
}

type Props = { title: string; subtitle?: string; onBack?: () => void; leading?: ReactNode; trailing?: ReactNode };

export default function AppHeader({ title, subtitle, onBack, leading, trailing }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { paddingTop: insets.top }]}>
      <View style={styles.row}>
        {onBack ? <HeaderButton icon="back" label="Back" onPress={onBack} /> : null}
        {leading}
        <View style={styles.titles}>
          <Text accessibilityRole="header" numberOfLines={1} style={[styles.title, !onBack && styles.large]}>
            {title}
          </Text>
          {subtitle ? (
            <Text numberOfLines={1} style={styles.subtitle}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        {trailing}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { backgroundColor: brand.header },
  row: { flexDirection: "row", alignItems: "center", gap: 8, minHeight: 60, paddingHorizontal: 8, width: "100%", maxWidth: 720, alignSelf: "center" },
  button: { width: 44, height: 44, alignItems: "center", justifyContent: "center", borderRadius: 22 },
  titles: { flex: 1, paddingHorizontal: 4 },
  title: { color: brand.onHeader, fontSize: 17, fontWeight: "700" },
  large: { fontSize: 22 },
  subtitle: { color: brand.onHeaderMuted, fontSize: 13 },
});
