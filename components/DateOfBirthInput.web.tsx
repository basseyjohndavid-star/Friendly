import { useAppColorScheme, useThemeColors } from "../lib/theme";

export type DateOfBirthInputProps = {
  value: string;
  onChangeText: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  accessibilityLabel?: string;
  anyAge?: boolean;
};

function toIsoDate(value: string): string {
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return "";
  return `${match[3]}-${match[2]}-${match[1]}`;
}

function fromIsoDate(value: string): string {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return "";
  return `${match[3]}/${match[2]}/${match[1]}`;
}

function dateToIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function DateOfBirthInput({
  value,
  onChangeText,
  onFocus,
  onBlur,
  accessibilityLabel,
  anyAge,
}: DateOfBirthInputProps) {
  const colors = useThemeColors();
  const scheme = useAppColorScheme();

  const today = new Date();
  const latestAllowed = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate());
  const earliestAllowed = new Date(today.getFullYear() - 120, today.getMonth(), today.getDate());

  return (
    <input
      type="date"
      aria-label={accessibilityLabel ?? "Date of birth"}
      value={toIsoDate(value)}
      min={dateToIsoDate(earliestAllowed)}
      // The age gate must let a younger date be entered so it can explain why it is refused.
      max={dateToIsoDate(anyAge ? today : latestAllowed)}
      onChange={(event) => onChangeText(fromIsoDate(event.target.value))}
      onFocus={onFocus}
      onBlur={onBlur}
      style={{
        flex: 1,
        minWidth: 0,
        minHeight: 52,
        width: "100%",
        padding: 0,
        border: "none",
        outline: "none",
        backgroundColor: "transparent",
        color: colors.foreground,
        fontSize: 15,
        lineHeight: "21px",
        fontFamily: "inherit",
        boxSizing: "border-box",
        colorScheme: scheme,
      }}
    />
  );
}
