import type { ReactNode } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { useThemeColors } from "../lib/theme";

/** A bottom sheet for actions that need a decision. */
export default function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const colors = useThemeColors();
  return (
    <Modal transparent visible animationType="slide" onRequestClose={onClose}>
      <View style={styles.wrap}>
        <Pressable accessibilityLabel="Close" style={styles.backdrop} onPress={onClose} />
        <View style={[styles.sheet, { backgroundColor: colors.card }]}>
          <Text accessibilityRole="header" style={[styles.title, { color: colors.foreground }]}>{title}</Text>
          <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">{children}</ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, justifyContent: "flex-end" },
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(20,10,35,0.5)" },
  sheet: { borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: "85%", width: "100%", maxWidth: 720, alignSelf: "center", paddingTop: 16 },
  title: { fontSize: 18, fontWeight: "700", paddingHorizontal: 20, paddingBottom: 8 },
  body: { padding: 20, paddingTop: 8, gap: 12 },
});
