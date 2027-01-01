import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from "react-native";

import { useThemeColors } from "../lib/theme";

export function Field({ label, error, hint, ...input }: TextInputProps & { label: string; error?: string | null; hint?: string }) {
  const colors = useThemeColors();
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: colors.foreground }]}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        autoCorrect={false}
        placeholderTextColor={colors.mutedForeground}
        selectionColor={colors.primary}
        {...input}
        style={[
          styles.input,
          { backgroundColor: colors.input, borderColor: error ? colors.destructive : colors.border, color: colors.foreground },
        ]}
      />
      {hint ? <Text style={[styles.hint, { color: colors.mutedForeground }]}>{hint}</Text> : null}
      {error ? <Text accessibilityLiveRegion="polite" style={[styles.hint, { color: colors.destructive }]}>{error}</Text> : null}
    </View>
  );
}

type Option<T> = { value: T; label: string; hint?: string };

/** Chips for one choice, or several when `value` is an array. */
export function Choices<T extends string | number>({ label, options, value, onChange }: {
  label?: string;
  options: Option<T>[];
  value: T | T[] | null;
  onChange: (value: T) => void;
}) {
  const colors = useThemeColors();
  const multiple = Array.isArray(value);
  return (
    <View style={styles.field}>
      {label ? <Text style={[styles.label, { color: colors.foreground }]}>{label}</Text> : null}
      <View style={styles.chips} accessibilityRole={multiple ? undefined : "radiogroup"}>
        {options.map((o) => {
          const on = multiple ? (value as T[]).includes(o.value) : value === o.value;
          return (
            <Pressable
              key={o.value}
              accessibilityRole={multiple ? "checkbox" : "radio"}
              aria-checked={on}
              onPress={() => onChange(o.value)}
              style={[
                styles.chip,
                o.hint ? styles.card : null,
                { borderColor: on ? colors.primary : colors.border, backgroundColor: on ? colors.secondary : "transparent" },
              ]}
            >
              <Text style={[styles.chipText, { color: on ? colors.secondaryForeground : colors.foreground }]}>{o.label}</Text>
              {o.hint ? <Text style={[styles.hint, { color: colors.mutedForeground }]}>{o.hint}</Text> : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export function Toast({ text, bad }: { text: string | null; bad?: boolean }) {
  const colors = useThemeColors();
  return text ? (
    <Text accessibilityLiveRegion="polite" style={[styles.toast, { color: bad ? colors.destructive : colors.primary }]}>{text}</Text>
  ) : null;
}

const styles = StyleSheet.create({
  field: { gap: 6 },
  label: { fontSize: 14, fontWeight: "600" },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
  hint: { fontSize: 13, lineHeight: 18 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { borderWidth: 1, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 9, minHeight: 40, justifyContent: "center" },
  card: { flexBasis: "47%", flexGrow: 1, borderRadius: 12, gap: 2 },
  chipText: { fontSize: 14, fontWeight: "600" },
  toast: { fontSize: 14, lineHeight: 20 },
});
