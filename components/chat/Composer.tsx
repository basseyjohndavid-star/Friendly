import { useState, type ReactNode } from "react";
import { Platform, Pressable, StyleSheet, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useThemeColors } from "../../lib/theme";
import Icon from "../Icon";

type Props = { onSend: (text: string) => void; disabled?: boolean; placeholder?: string; leading?: ReactNode };

export default function Composer({ onSend, disabled, placeholder = "Message", leading }: Props) {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  const [text, setText] = useState("");
  const ready = !disabled && !!text.trim();

  const send = () => {
    if (!ready) return;
    onSend(text.trim());
    setText("");
  };

  return (
    <View style={[styles.bar, { backgroundColor: colors.background, paddingBottom: Math.max(insets.bottom, 8) }]}>
      <View style={styles.row}>
        {leading}
        <TextInput
          accessibilityLabel="Message"
          placeholder={disabled ? "You cannot send messages here" : placeholder}
          placeholderTextColor={colors.mutedForeground}
          selectionColor={colors.primary}
          editable={!disabled}
          maxLength={2000}
          multiline
          numberOfLines={Math.min(4, text.split("\n").length)}
          value={text}
          onChangeText={setText}
          // On the web Enter sends and Shift+Enter starts a new line.
          onKeyPress={(e: any) => {
            if (Platform.OS === "web" && e.nativeEvent.key === "Enter" && !e.nativeEvent.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          style={[styles.input, { backgroundColor: colors.input, borderColor: colors.border, color: colors.foreground }]}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Send"
          accessibilityState={{ disabled: !ready }}
          disabled={!ready}
          onPress={send}
          style={[styles.send, { backgroundColor: colors.primary, opacity: ready ? 1 : 0.45 }]}
        >
          <Icon name="send" color={colors.primaryForeground} size={20} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { paddingTop: 8, paddingHorizontal: 8 },
  row: { flexDirection: "row", alignItems: "flex-end", gap: 8, width: "100%", maxWidth: 704, alignSelf: "center" },
  input: { flex: 1, minWidth: 0, borderWidth: 1, borderRadius: 22, paddingHorizontal: 16, paddingVertical: 11, fontSize: 16, lineHeight: 20 },
  send: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
});
