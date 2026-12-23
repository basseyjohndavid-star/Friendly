import { useState } from "react";
import type { ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
  type TextInputProps,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { API_URL, login, register } from "../lib/api";
import { loginSchema, signupSchema, type LoginValues, type SignupField, type SignupValues } from "../lib/signup-validation";
import { useThemeColors } from "../lib/theme";
import DateOfBirthInput from "./DateOfBirthInput";

const WELCOME_BACKGROUND = "#35126c";
const WELCOME_BUTTON = "#5c27a1";
const WELCOME_BUTTON_HOVER = "#4a1d85";
const BRAND_CYAN = "#23c5d5";
const SIGNUP_FIELDS: SignupField[] = ["displayName", "email", "password", "dateOfBirth"];

type Notice = { text: string; tone: "success" | "error" | "info" };

type FieldProps = {
  label: string;
  value: string;
  placeholder: string;
  error?: string;
  onChangeText: (value: string) => void;
  accessibilityHint?: string;
  hint?: string;
  trailing?: ReactNode;
  renderInput?: (handlers: { onFocus: () => void; onBlur: () => void }) => ReactNode;
} & Pick<
  TextInputProps,
  "autoCapitalize" | "autoComplete" | "keyboardType" | "returnKeyType" | "secureTextEntry" | "maxLength"
>;

const webInputReset =
  Platform.OS === "web" ? ({ outlineStyle: "none", outlineWidth: 0 } as any) : undefined;
const webPointerStyle = Platform.OS === "web" ? ({ cursor: "pointer" } as any) : undefined;

function hoverHandlers(onChange: (hovering: boolean) => void) {
  if (Platform.OS !== "web") return {};
  return {
    onMouseEnter: () => onChange(true),
    onMouseLeave: () => onChange(false),
  } as any;
}

function pressableHoverHandlers(onChange: (hovering: boolean) => void) {
  if (Platform.OS !== "web") return {};
  return {
    onHoverIn: () => onChange(true),
    onHoverOut: () => onChange(false),
  } as any;
}

function describeError(error: unknown, fallback: string): Notice {
  if (error instanceof TypeError) {
    return {
      tone: "info",
      text: `Preview mode: your details are valid, but the Freendly API at ${API_URL} could not be reached. Set EXPO_PUBLIC_API_URL to your deployed backend to enable real submissions.`,
    };
  }
  if (error instanceof Error && error.message) {
    return { tone: "error", text: error.message };
  }
  return { tone: "error", text: fallback };
}

function BrandLogo({ onDark = false }: { onDark?: boolean }) {
  const colors = useThemeColors();

  return (
    <View style={styles.brandRow} accessibilityLabel="freendly">
      <View style={[styles.brandMark, { backgroundColor: onDark ? BRAND_CYAN : "#9670ce" }]}>
        <View style={[styles.brandMarkCenter, { backgroundColor: onDark ? WELCOME_BACKGROUND : "#35126c" }]} />
      </View>
      <Text style={[styles.brandName, { color: onDark ? "#ffffff" : colors.primary }]}>freendly</Text>
    </View>
  );
}

function FormField({
  label,
  value,
  placeholder,
  error,
  onChangeText,
  accessibilityHint,
  hint,
  trailing,
  renderInput,
  ...inputProps
}: FieldProps) {
  const colors = useThemeColors();
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const borderColor = error
    ? colors.destructive
    : focused
      ? colors.primary
      : hovered
        ? colors.primary
        : colors.border;

  return (
    <View style={styles.fieldContainer}>
      <Text style={[styles.fieldLabel, { color: colors.foreground }]}>{label}</Text>
      <View
        {...hoverHandlers(setHovered)}
        style={[
          styles.inputShell,
          {
            backgroundColor: colors.input,
            borderColor,
            borderWidth: focused ? 2 : 1,
          },
        ]}
      >
        {renderInput ? (
          renderInput({
            onFocus: () => setFocused(true),
            onBlur: () => setFocused(false),
          })
        ) : (
          <TextInput
            accessibilityLabel={label}
            accessibilityHint={accessibilityHint}
            autoCorrect={false}
            onBlur={() => setFocused(false)}
            onChangeText={onChangeText}
            onFocus={() => setFocused(true)}
            placeholder={placeholder}
            placeholderTextColor={colors.mutedForeground}
            selectionColor={colors.primary}
            style={[styles.inputText, webInputReset, { color: colors.foreground }]}
            value={value}
            {...inputProps}
          />
        )}
        {trailing}
      </View>
      {hint ? <Text style={[styles.fieldHint, { color: colors.mutedForeground }]}>{hint}</Text> : null}
      {error ? (
        <Text accessibilityLiveRegion="polite" style={[styles.fieldError, { color: colors.destructive }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

function WelcomePanel({
  wide,
  minimumHeight,
  surfaceColor,
  isLogin,
  onSwitchMode,
}: {
  wide: boolean;
  minimumHeight: number;
  surfaceColor: string;
  isLogin: boolean;
  onSwitchMode: () => void;
}) {
  const [buttonHovered, setButtonHovered] = useState(false);

  return (
    <View
      style={[
        styles.welcomePanel,
        wide ? styles.welcomePanelWide : styles.welcomePanelNarrow,
        {
          minHeight: wide ? minimumHeight : 380,
          paddingHorizontal: wide ? 72 : 26,
          paddingTop: wide ? 78 : 36,
          paddingBottom: wide ? 82 : 38,
        },
      ]}
    >
      <View pointerEvents="none" style={[styles.orbit, styles.orbitTop]} />
      <View pointerEvents="none" style={[styles.orbit, styles.orbitMiddle]} />
      <View pointerEvents="none" style={[styles.orbit, styles.orbitBottom]} />

      {wide ? (
        <Svg
          width={86}
          height="100%"
          viewBox="0 0 86 1000"
          preserveAspectRatio="none"
          pointerEvents="none"
          style={styles.wavyEdge}
        >
          <Path
            d="M0 0 H86 C56 42 57 133 37 187 C18 238 8 273 18 316 C33 381 45 421 22 478 C1 529 6 583 24 637 C48 707 70 749 68 806 C65 875 48 949 86 1000 H0 Z"
            fill={surfaceColor}
          />
        </Svg>
      ) : null}

      <View style={styles.welcomeContent}>
        <BrandLogo onDark />
        <View style={styles.welcomeCenter}>
          <Text style={styles.welcomeTitle}>{isLogin ? "Welcome back." : "Glad you're here."}</Text>
          <Text style={styles.welcomeCopy}>
            {isLogin
              ? "Log in to pick up where your conversations left off."
              : "A place to talk freely, meet people through shared interests, and be heard — without putting your appearance first."}
          </Text>
          <Pressable
            {...pressableHoverHandlers(setButtonHovered)}
            accessibilityRole="button"
            onPress={onSwitchMode}
            style={({ pressed }) => [
              styles.welcomeButton,
              webPointerStyle,
              buttonHovered && styles.welcomeButtonHover,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.welcomeButtonText}>
              {isLogin ? "Create your account" : "I already have an account"}
            </Text>
          </Pressable>
        </View>
        <View style={styles.welcomeFooter}>
          <Text style={styles.welcomePromise}>NO FACES. JUST CONVERSATIONS.</Text>
          <Text style={styles.welcomeFootnote}>Your real identity stays private from other members.</Text>
        </View>
      </View>
    </View>
  );
}

export default function SignupScreen({ onAuthSuccess }: { onAuthSuccess?: (token?: string) => void } = {}) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const wide = width >= 860;
  const panelHeight = Math.max(height - insets.top - insets.bottom, 900);

  const [isLogin, setIsLogin] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<SignupField, string>>>({});
  const [notice, setNotice] = useState<Notice | null>(null);
  const [legalNotice, setLegalNotice] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitHovered, setSubmitHovered] = useState(false);
  const [toggleHovered, setToggleHovered] = useState(false);
  const [switchHovered, setSwitchHovered] = useState(false);

  const clearFeedback = () => {
    setErrors({});
    setNotice(null);
    setLegalNotice(false);
  };

  const switchMode = () => {
    setIsLogin((current) => !current);
    clearFeedback();
  };

  const validateAndSubmit = async () => {
    if (submitting) return;
    clearFeedback();

    if (isLogin) {
      const result = loginSchema.safeParse({ email, password } satisfies LoginValues);
      if (!result.success) {
        const fieldErrors = result.error.flatten().fieldErrors;
        setErrors({
          email: fieldErrors.email?.[0],
          password: fieldErrors.password?.[0],
        });
        return;
      }

      setSubmitting(true);
      try {
        const response = await login({ email: result.data.email, password: result.data.password });
        const token = response?.token;
        if (token && typeof window !== "undefined") {
          try {
            window.localStorage.setItem("freendly_token", token);
          } catch {
            // ignore storage failures
          }
        }
        setNotice({ tone: "success", text: "Logged in successfully. Welcome back!" });
        onAuthSuccess?.(token);
      } catch (error) {
        setNotice(describeError(error, "Login failed"));
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const values: SignupValues = { displayName, email, password, dateOfBirth };
    const result = signupSchema.safeParse(values);
    if (!result.success) {
      const fieldErrors: Partial<Record<SignupField, string>> = {};
      const flattened = result.error.flatten().fieldErrors;
      for (const field of SIGNUP_FIELDS) {
        const message = flattened[field]?.[0];
        if (message) fieldErrors[field] = message;
      }
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    try {
      const apiResult = await register({ ...result.data });
      const token = apiResult?.token;
      if (token && typeof window !== "undefined") {
        try {
          window.localStorage.setItem("freendly_token", token);
        } catch {
          // ignore storage failures
        }
      }
      const name = apiResult.user?.displayName;
      setNotice({
        tone: "success",
        text: name ? `Account created — welcome, ${name}!` : "Account created. Welcome to Freendly!",
      });
      onAuthSuccess?.(token);
    } catch (error) {
      setNotice(describeError(error, "Registration failed"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        style={[styles.flex, { backgroundColor: colors.background }]}
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.page,
            wide ? styles.pageWide : styles.pageNarrow,
            { backgroundColor: colors.background, minHeight: wide ? panelHeight : undefined },
          ]}
        >
          <View
            style={[
              styles.formPanel,
              wide ? styles.formPanelWide : styles.formPanelNarrow,
              {
                paddingHorizontal: wide ? Math.min(92, Math.max(48, width * 0.065)) : 24,
                paddingTop: wide ? 54 : 32,
                paddingBottom: wide ? 42 : 38,
              },
            ]}
          >
            <View style={styles.formInner}>
              <BrandLogo />

              <View style={{ marginTop: wide ? 64 : 28 }}>
                <Text style={[styles.eyebrow, { color: colors.primary }]}>
                  {isLogin ? "WELCOME BACK" : "CREATE YOUR ACCOUNT"}
                </Text>
                <Text style={[styles.heading, { color: colors.foreground }]}>
                  {isLogin ? "Good to have you back." : "Your next good conversation starts here."}
                </Text>
                <Text style={[styles.description, { color: colors.mutedForeground }]}>
                  {isLogin
                    ? "Log in to continue the conversations that matter to you."
                    : "Create a private profile. You choose what to share, and your face is never required."}
                </Text>

                <View style={styles.fields}>
                  {!isLogin ? (
                    <FormField
                      label="Display name"
                      value={displayName}
                      onChangeText={setDisplayName}
                      placeholder="Choose a name people can call you"
                      error={errors.displayName}
                      autoCapitalize="words"
                      autoComplete="name"
                      returnKeyType="next"
                    />
                  ) : null}

                  <FormField
                    label="Email address"
                    value={email}
                    onChangeText={setEmail}
                    placeholder="you@example.com"
                    error={errors.email}
                    autoCapitalize="none"
                    autoComplete="email"
                    keyboardType="email-address"
                    returnKeyType="next"
                  />

                  <FormField
                    label="Password"
                    value={password}
                    onChangeText={setPassword}
                    placeholder={isLogin ? "Enter your password" : "Create a strong password"}
                    error={errors.password}
                    hint={isLogin ? undefined : "8+ characters with upper, lower and a number."}
                    autoCapitalize="none"
                    autoComplete={isLogin ? "current-password" : "new-password"}
                    secureTextEntry={!showPassword}
                    returnKeyType="done"
                    trailing={
                      <Pressable
                        {...pressableHoverHandlers(setToggleHovered)}
                        accessibilityRole="button"
                        accessibilityLabel={showPassword ? "Hide password" : "Show password"}
                        onPress={() => setShowPassword((shown) => !shown)}
                        style={[styles.passwordToggle, webPointerStyle, toggleHovered && styles.linkHover]}
                      >
                        <Text
                          style={[
                            styles.passwordToggleText,
                            { color: colors.primary },
                            toggleHovered && styles.underline,
                          ]}
                        >
                          {showPassword ? "Hide" : "Show"}
                        </Text>
                      </Pressable>
                    }
                  />

                  {!isLogin ? (
                    <FormField
                      label="Date of birth"
                      value={dateOfBirth}
                      onChangeText={setDateOfBirth}
                      placeholder="DD / MM / YYYY"
                      error={errors.dateOfBirth}
                      hint="Tap to choose your date of birth — you must be at least 13 years old to join."
                      renderInput={({ onFocus, onBlur }) => (
                        <DateOfBirthInput
                          value={dateOfBirth}
                          onChangeText={setDateOfBirth}
                          onFocus={onFocus}
                          onBlur={onBlur}
                          accessibilityLabel="Date of birth"
                        />
                      )}
                    />
                  ) : null}
                </View>

                <Pressable
                  {...pressableHoverHandlers(setSubmitHovered)}
                  accessibilityRole="button"
                  disabled={submitting}
                  onPress={validateAndSubmit}
                  style={({ pressed }) => [
                    styles.submitButton,
                    webPointerStyle,
                    { backgroundColor: colors.primary },
                    submitHovered && !submitting && styles.buttonHover,
                    pressed && styles.buttonPressed,
                    submitting && styles.disabled,
                  ]}
                >
                  <Text style={styles.submitText}>
                    {submitting
                      ? isLogin
                        ? "Logging in…"
                        : "Creating account…"
                      : isLogin
                        ? "Log in"
                        : "Create account"}
                  </Text>
                </Pressable>

                {notice ? (
                  <Text
                    accessibilityLiveRegion="polite"
                    style={[
                      styles.notice,
                      {
                        color:
                          notice.tone === "error"
                            ? colors.destructive
                            : notice.tone === "success"
                              ? colors.foreground
                              : colors.mutedForeground,
                      },
                    ]}
                  >
                    {notice.text}
                  </Text>
                ) : null}

                {!isLogin ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Terms and Privacy Policy"
                    onPress={() => setLegalNotice((visible) => !visible)}
                    style={styles.legalButton}
                  >
                    <Text style={[styles.legalText, { color: colors.mutedForeground }]}>
                      By continuing, you agree to our{" "}
                      <Text style={{ color: colors.primary, fontWeight: "600" }}>Terms</Text> and{" "}
                      <Text style={{ color: colors.primary, fontWeight: "600" }}>Privacy Policy</Text>.
                    </Text>
                  </Pressable>
                ) : null}

                {legalNotice ? (
                  <Text style={[styles.notice, { color: colors.mutedForeground }]}>
                    The legal pages are not connected yet.
                  </Text>
                ) : null}

                <Pressable
                  {...pressableHoverHandlers(setSwitchHovered)}
                  accessibilityRole="button"
                  onPress={switchMode}
                  style={({ pressed }) => [
                    styles.switchRow,
                    webPointerStyle,
                    pressed && styles.buttonPressed,
                  ]}
                >
                  <Text style={[styles.switchCopy, { color: colors.mutedForeground }]}>
                    {isLogin ? "New to freendly?" : "Already have an account?"}
                  </Text>
                  <Text
                    style={[
                      styles.switchAction,
                      { color: colors.primary },
                      switchHovered && styles.underline,
                    ]}
                  >
                    {isLogin ? "Create one" : "Log in"}
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>

          <WelcomePanel
            wide={wide}
            minimumHeight={panelHeight}
            surfaceColor={colors.background}
            isLogin={isLogin}
            onSwitchMode={switchMode}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  page: { flexGrow: 1, width: "100%" },
  pageWide: { flexDirection: "row" },
  pageNarrow: { flexDirection: "column" },
  formPanel: { justifyContent: "flex-start" },
  formPanelWide: { flexGrow: 1, flexBasis: 0 },
  formPanelNarrow: { flexGrow: 0, flexBasis: "auto" },
  formInner: { width: "100%", maxWidth: 520, alignSelf: "center" },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  brandMark: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  brandMarkCenter: { width: 15, height: 15, borderRadius: 8 },
  brandName: { fontSize: 23, lineHeight: 30, fontWeight: "700", letterSpacing: -0.5 },
  eyebrow: { fontSize: 12, lineHeight: 16, fontWeight: "700", letterSpacing: 0.35 },
  heading: { marginTop: 16, fontSize: 32, lineHeight: 39, fontWeight: "700", letterSpacing: -0.9 },
  description: { marginTop: 10, fontSize: 16, lineHeight: 22 },
  fields: { marginTop: 28, gap: 16 },
  fieldContainer: { gap: 8 },
  fieldLabel: { fontSize: 13, lineHeight: 18, fontWeight: "500" },
  inputShell: {
    minHeight: 54,
    borderWidth: 1,
    borderRadius: 11,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
  },
  inputText: { flex: 1, minHeight: 52, fontSize: 15, lineHeight: 21, paddingVertical: 0 },
  fieldHint: { fontSize: 12, lineHeight: 17 },
  fieldError: { fontSize: 12, lineHeight: 17 },
  passwordToggle: { minHeight: 44, minWidth: 52, alignItems: "center", justifyContent: "center" },
  passwordToggleText: { fontSize: 13, fontWeight: "600" },
  underline: { textDecorationLine: "underline" },
  linkHover: { opacity: 0.75 },
  submitButton: {
    marginTop: 24,
    minHeight: 54,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  submitText: { color: "#ffffff", fontSize: 15, lineHeight: 20, fontWeight: "700" },
  disabled: { opacity: 0.6 },
  buttonHover: { opacity: 0.9, transform: [{ translateY: -1 }] },
  buttonPressed: { opacity: 0.78 },
  notice: { textAlign: "center", marginTop: 12, fontSize: 13, lineHeight: 19 },
  legalButton: { marginTop: 14, minHeight: 44, alignItems: "center", justifyContent: "center" },
  legalText: { fontSize: 12, lineHeight: 18, textAlign: "center" },
  switchRow: {
    marginTop: 14,
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  switchCopy: { fontSize: 14, lineHeight: 20 },
  switchAction: { fontSize: 14, lineHeight: 20, fontWeight: "700" },
  welcomePanel: {
    backgroundColor: WELCOME_BACKGROUND,
    justifyContent: "space-between",
    overflow: "hidden",
    position: "relative",
  },
  welcomePanelWide: { flexGrow: 1, flexBasis: 0 },
  welcomePanelNarrow: { flexGrow: 0, flexBasis: "auto" },
  orbit: { position: "absolute", borderRadius: 999 },
  orbitTop: { width: 148, height: 148, top: "10%", right: "13%", backgroundColor: "#45187f" },
  orbitMiddle: { width: 250, height: 250, top: "47%", left: "14%", backgroundColor: "#421778" },
  orbitBottom: { width: 210, height: 210, bottom: "6%", right: "1%", backgroundColor: "#472080" },
  wavyEdge: { position: "absolute", top: 0, bottom: 0, left: 0, zIndex: 1 },
  welcomeContent: { flex: 1, justifyContent: "space-between", zIndex: 2 },
  welcomeCenter: { alignItems: "center", justifyContent: "center", paddingVertical: 36 },
  welcomeTitle: {
    color: "#ffffff",
    fontSize: 34,
    fontWeight: "700",
    lineHeight: 42,
    letterSpacing: -0.8,
    textAlign: "center",
  },
  welcomeCopy: {
    maxWidth: 430,
    marginTop: 18,
    color: "#eee7f6",
    fontSize: 17,
    lineHeight: 23,
    textAlign: "center",
  },
  welcomeButton: {
    minWidth: 260,
    marginTop: 42,
    paddingHorizontal: 24,
    minHeight: 52,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#8b64bb",
    backgroundColor: WELCOME_BUTTON,
    alignItems: "center",
    justifyContent: "center",
  },
  welcomeButtonHover: { backgroundColor: WELCOME_BUTTON_HOVER, borderColor: "#a98ad4" },
  welcomeButtonText: {
    color: "#ffffff",
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600",
    textAlign: "center",
  },
  welcomeFooter: { alignItems: "center", gap: 12 },
  welcomePromise: {
    color: "#d8c8ed",
    fontSize: 12,
    lineHeight: 17,
    fontWeight: "700",
    textAlign: "center",
  },
  welcomeFootnote: { color: "#d8c8ed", fontSize: 13, lineHeight: 19, textAlign: "center" },
});
