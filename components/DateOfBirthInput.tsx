import { StyleSheet, TextInput } from "react-native";

import { useThemeColors } from "../lib/theme";

export type DateOfBirthInputProps = {
  value: string;
  onChangeText: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  accessibilityLabel?: string;
  anyAge?: boolean;
};

function formatDateOfBirth(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

export default function DateOfBirthInput({
  value,
  onChangeText,
  onFocus,
  onBlur,
  accessibilityLabel,
}: DateOfBirthInputProps) {
  const colors = useThemeColors();

  return (
    <TextInput
      accessibilityLabel={accessibilityLabel ?? "Date of birth"}
      autoCapitalize="none"
      autoComplete="off"
      autoCorrect={false}
      keyboardType="number-pad"
      maxLength={10}
      onBlur={onBlur}
      onChangeText={(next) => onChangeText(formatDateOfBirth(next))}
      onFocus={onFocus}
      placeholder="DD / MM / YYYY"
      placeholderTextColor={colors.mutedForeground}
      selectionColor={colors.primary}
      style={[styles.input, { color: colors.foreground }]}
      value={value}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    flex: 1,
    minHeight: 52,
    fontSize: 15,
    lineHeight: 21,
    paddingVertical: 0,
  },
});
