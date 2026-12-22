import { useState } from "react";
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
import type { ReactNode } from "react";
import Svg, { Path } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useThemeColors } from "@/lib/theme";
import {
  loginSchema,
  signupSchema,
  type LoginValues,
  type SignupField,
  type SignupValues,
} from "@/lib/signup-validation";
import { register } from "@/lib/api";

const WELCOME_BACKGROUND = "#35126c";
const WELCOME_BUTTON = "#5c27a1";
const BRAND_CYAN = "#23c5d5";
const SIGNUP_FIELDS: SignupField[] = ["displayName", "email", "password", "dateOfBirth"];

type FieldProps = {
  label: string;
  value: string;
  placeholder: string;
  error?: string;
  onChangeText: (value: string) => void;
  accessibilityHint?: string;
  trailing?: ReactNode;
} & Pick<
  TextInputProps,
  | "autoCapitalize"
  | "autoComplete"
  | "keyboardType"
  | "returnKeyType"
  | "secureTextEntry"
  | "textContentType"
>;

function BrandLogo({ onDark = false }: { onDark?: boolean }) {
  const colors = useThemeColors();

  return (
    <View className="flex-row items-center gap-3" accessibilityLabel="freendly">
      <View
        style={[/* styles.brandMark, */ { backgroundColor: onDark ? BRAND_CYAN : "#9670ce" }]}
      >
        <View
          style={/* [styles.brandMarkCenter, */ { backgroundColor: onDark ? WELCOME_BACKGROUND : "#35126c" }]}
        />
      </View>
      <Text style={[/* styles.brandName, */ { color: onDark ? "#ffffff" : colors.primary }]}>freendly</Text>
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
  trailing,
  ...inputProps
}: FieldProps) {
  const colors = useThemeColors();

  return (
    <View className="gap-2">
      <Text style={[/* styles.fieldLabel, */ { color: colors.foreground }]}>{label}</Text>
      <View
        style={[
          /* styles.inputShell, */
          {
            backgroundColor: colors.input,
            borderColor: error ? colors.destructive : colors.border,
          },
        ]}
      >
        <TextInput
          accessibilityLabel={label}
          accessibilityHint={accessibilityHint}
          autoCorrect={false}
          className="flex-1"
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.mutedForeground}
          selectionColor={colors.primary}
          style={[/* styles.inputText, */ { color: colors.foreground }]}
          value={value}
          {...inputProps}
        />
        {trailing}
      </View>
      {error ? (
        <Text accessibilityLiveRegion="polite" style={[/* styles.fieldError, */ { color: colors.destructive }]}>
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
  return (
    <View
      style={[
        /* styles.welcomePanel, */
        {
          flexGrow: wide ? 1 : 0,
          flexBasis: wide ? 0 : "auto",
          minHeight: wide ? minimumHeight : 380,
          paddingHorizontal: wide ? 72 : 26,
          paddingTop: wide ? 78 : 36,
          paddingBottom: wide ? 82 : 38,
        },
      ]}
    >
      <View pointerEvents="none" style={/* styles.orbitTop */ { position: "absolute", width: 148, height: 148, borderRadius: 74, top: "10%", right: "13%", backgroundColor: "#45187f" } } />
      <View pointerEvents="none" style={/* styles.orbitMiddle */ { position: "absolute", width: 250, height: 250, borderRadius: 125, top: "47%", left: "14%", backgroundColor: "#421778" } } />
      <View pointerEvents="none" style={/* styles.orbitBottom */ { position: "absolute", width: 210, height: 210, borderRadius: 105, bottom: "6%", right: "1%", backgroundColor: "#472080" } } />
      {wide ? (
        <Svg
          width={86}
          height="100%"
          viewBox="0 0 86 1000"
          preserveAspectRatio="none"
          pointerEvents="none"
          style={/* styles.wavyEdge */ { position: "absolute", top: 0, bottom: 0, left: 0, zIndex: 1 }} 
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          <Path
            d="M0 0 H86 C56 42 57 133 37 187 C18 238 8 273 18 316 C33 381 46 421 22 478 C1 529 6 583 24 637 C48 707 70 749 68 806 C65 875 48 949 86 1000 H0 Z"
            fill={surfaceColor}
          />
        </Svg>
      ) : null}

      <View style={/* styles.welcomeContent */ { flex: 1, justifyContent: "space-between", zIndex: 1 }}>
        <BrandLogo onDark />
        <View style={/* styles.welcomeCenter */ { alignItems: "center", justifyContent: "center", paddingVertical: 36 }}>
          <Text style={/* [styles.welcomeTitle, */ { fontSize: wide ? 38 : 32 }]}>
            {isLogin ? "Welcome back." : "Glad you're here."}
          </Text>
          <Text style={/* styles.welcomeCopy */}>{isLogin ? "Log in to pick up where your conversations left off." : "A place to talk freely, meet people through shared interests, and be heard — without putting your appearance first."}</Text>
          <Pressable
            accessibilityRole="button"
            onPress={onSwitchMode}
            style={/* styles.welcomeButton */ { minWidth: 260, marginTop: 42, paddingHorizontal: 24, borderRadius: 28, borderWidth: 1, borderColor: "#8b64bb", backgroundColor: WELCOME_BUTTON, alignItems: "center", justifyContent: "center" }}
          >
            <Text style={/* styles.welcomeButtonText */ { color: "#ffffff", fontSize: 14, lineHeight: 20, fontWeight: "600", textAlign: "center" }}>
              {isLogin ? "Create your account" : "I already have an account"}
            </Text>
          </Pressable>
        </View>
        <View className="items-center gap-3">
          <Text style={/* styles.welcomePromise */ { color: "#d8c8ed", fontSize: 12, lineHeight: 17, fontWeight: "700", textAlign: "center" }}>NO FACES. JUST CONVERSATIONS.</Text>
          <Text style={/* styles.welcomeFootnote */ { color: "#d8c8ed", fontSize: 13, lineHeight: 19, textAlign: "center" }}>Your real identity stays private from other members.</Text>
        </View>
      </View>
    </View>
  );
}

export default function SignupScreen() {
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
  const [notice, setNotice] = useState("");
  const [legalNotice, setLegalNotice] = useState(false);

  const clearFeedback = () => {
    setErrors({});
    setNotice("");
    setLegalNotice(false);
  };

  const switchMode = () => {
    setIsLogin((current) => !current);
    clearFeedback();
  };

  const validateAndRegister = async () => {
    clearFeedback();

    if (isLogin) {
      const result = loginSchema.safeParse({ email, password } satisfies LoginValues);
      if (!result.success) {
        setErrors({
          email: result.error.flatten().fieldErrors.email?.[0],
          password: result.error.flatten().fieldErrors.password?.[0],
        });
        return;
      }
      setNotice("Your details are valid. Log in is not connected yet.");
      return;
    }

    // ---- Signup flow ----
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

    try {
      const apiResult = await register({
        displayName: values.displayName,
        email: values.email,
        password: values.password,
        dateOfBirth: values.dateOfBirth,
      });
      setNotice(`✅ ${apiResult.user?.displayName ?? "Account created"}`);
      // TODO: redirect or store token
    } catch (e: any) {
      setNotice(`❌ ${e.message || "Registration failed"}`);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={/* styles.keyboardAvoidingView */ { flex: 1 }}
    >
      <ScrollView
        className="flex-1 bg-background"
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
            /* styles.page, */
            {
              flexDirection: wide ? "row" : "column",
              minHeight: wide ? panelHeight : undefined,
              backgroundColor: colors.background,
            },
          ]}
        >
          <View
            style={[
              /* styles.formPanel, */
              {
                flexGrow: wide ? 1 : 0,
                flexBasis: wide ? 0 : "auto",
                paddingHorizontal: wide ? Math.min(92, Math.max(48, width * 0.065)) : 24,
                paddingTop: wide ? 54 : 32,
                paddingBottom: wide ? 42 : 38,
              },
            ]}
          >
            <View style={[/* styles.formInner, */ { maxWidth: 520, margin: "auto" }]}>
              <BrandLogo />

              <View style={/* { marginTop: wide ? 76 : 44 } */ { marginTop: 20 }}>
                <Text style={/* styles.eyebrow, */ { color: colors.primary }]}>
                  {isLogin ? "WELCOME BACK" : "CREATE YOUR ACCOUNT"}
                </Text>
                <Text style={/* styles.heading, */ { color: colors.foreground }]}>
                  {isLogin ? "Good to have you back." : "Your next good conversation starts here."}
                </Text>
                <Text style={/* styles.description, */ { color: colors.mutedForeground }]}>
                  {isLogin
                    ? "Log in to continue the conversations that matter to you."
                    : "Create a private profile. You choose what to share, and your face is never required."}
                </Text>

                <View style={/* styles.fields */ { marginTop: 28, gap: 16 }}>
                  {!isLogin ? (
                    <FormField
                      label="Display name"
                      value={displayName}
                      onChangeText={setDisplayName}
                      placeholder="Choose a name people can call you"
                      error={errors.displayName}
                      autoCapitalize="words"
                      autoComplete="name"
                      textContentType="name"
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
                    textContentType="emailAddress"
                    returnKeyType="next"
                  />
                  <FormField
                    label="Password"
                    value={password}
                    onChangeText={setPassword}
                    placeholder={isLogin ? "Enter your password" : "Create a strong password"}
                    error={errors.password}
                    autoCapitalize="none"
                    autoComplete={isLogin ? "current-password" : "new-password"}
                    textContentType={isLogin ? "password" : "newPassword"}
                    secureTextEntry={!showPassword}
                    returnKeyType="done"
                    trailing={
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={showPassword ? "Hide password" : "Show password"}
                        onPress={() => setShowPassword((shown) => !shown)}
                        style={{ minHeight: 44, minWidth: 52, display: "flex", alignItems: "center", justifyContent: "center" }}
                      >
                        <Text style={{ fontSize: 13, fontWeight: "600", color: colors.primary }}>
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
                      accessibilityHint="Enter your date of birth as day, month, then year."
                      autoCapitalize="none"
                      keyboardType="numbers-and-punctuation"
                      autoComplete="birthdate-full"
                      textContentType="birthdate"
                      returnKeyType="done"
                    />
                  ) : null}
                </View>

                <Pressable
                  accessibilityRole="button"
                  onPress={validateAndRegister}
                  style={/* [styles.submitButton, */ { marginTop: 24, borderRadius: 14, alignItems: "center", justifyContent: "center", backgroundColor: colors.primary } ]}
                >
                  <Text style={/* [styles.submitText, */ { color: "#ffffff", fontSize: 15, lineHeight: 20, fontWeight: "700" }]}>
                    {isLogin ? "Log in" : "Create account"}
                  </Text>
                </Pressable>

                {notice ? (
                  <Text accessibilityLiveRegion="polite" style={/* [styles.notice, */ { textAlign: "center", marginTop: 8, fontSize: 13, lineHeight: 19, color: colors.mutedForeground }]}>
                    {notice}
                  </Text>
                ) : null}

                {!isLogin ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Terms and Privacy Policy"
                    onPress={() => setLegalNotice((visible) => !visible)}
                    style={{ minHeight: 44, display: "flex", alignItems: "center", justifyContent: "center" }}
                  >
                    <Text style={{ color: colors.mutedForeground, fontSize: 12, lineHeight: 18, textAlign: "center" }}>
                      By continuing, you agree to our <span style={{ color: colors.primary, fontWeight: "600" }}>Terms</span> and <span style={{ color: colors.primary, fontWeight: "600" }}>Privacy Policy.</span>
                    </Text>
                  </Pressable>
                ) : null}

                {legalNotice ? (
                  <Text accessibilityLiveRegion="polite" style={/* [styles.notice, */ { textAlign: "center", color: colors.mutedForeground }]}>
                    The legal pages are not connected yet.
                  </Text>
                ) : null}

                <Pressable
                  accessibilityRole="button"
                  onPress={switchMode}
                  style={{ marginTop: 14 }}
                >
                  <Text style={{ color: colors.mutedForeground, fontSize: 14, lineHeight: 20 }}>
                    {isLogin ? "New to freendly?" : "Already have an account?"}
                  </Text>
                  <Text style={{ color: colors.primary, fontSize: 14, lineHeight: 20, fontWeight: "700" }}>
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
  /* keyboardAvoidingView: { flex: 1 }, */
  page: { flexGrow: 1, width: "100%" },
  formPanel: { flexGrow: 1, flexBasis: 0, justifyContent: "flex-start" },
  formInner: { width: "100%", alignSelf: "center" },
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
  heading: { marginTop: 16, fontSize: 34, lineHeight: 41, fontWeight: "700", letterSpacing: -0.9 },
  description: { marginTop: 10, fontSize: 16, lineHeight: 22 },
  fields: { marginTop: 28, gap: 16 },
  fieldLabel: { fontSize: 13, lineHeight: 18, fontWeight: "500" },
  inputShell: {
    minHeight: 54,
    borderWidth: 1,
    borderRadius: 11,
    paddingHorizontal: 15,
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
  },
  inputText: { minHeight: 52, fontSize: 15, lineHeight: 21, paddingVertical: 0 },
  fieldError: { fontSize: 12, lineHeight: 17 },
  passwordToggleText: { fontSize: 13, fontWeight: "600" },
  submitButton: {
    marginTop: 24,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  submitText: { fontSize: 15, lineHeight: 20, fontWeight: "700" },
  termsText: { textAlign: "center", fontSize: 12, lineHeight: 18 },
  notice: { textAlign: "center", marginTop: 8, fontSize: 13, lineHeight: 19 },
  modeLink: { marginTop: 14 },
  modeCopy: { fontSize: 14, lineHeight: 20 },
  modeAction: { fontSize: 14, lineHeight: 20, fontWeight: "700" },
  welcomePanel: {
    flexGrow: 1,
    flexBasis: 0,
    backgroundColor: "#191420",
    justifyContent: "space-between",
    overflow: "hidden",
    position: "relative",
  },
  wavyEdge: { position: "absolute", top: 0, bottom: 0, left: 0, zIndex: 1 },
  welcomeContent: { flex: 1, justifyContent: "space-between", zIndex: 1 },
  welcomeCenter: { alignItems: "center", justifyContent: "center", paddingVertical: 36 },
  welcomeTitle: { color: "#ffffff", fontWeight: "700", lineHeight: 48, letterSpacing: -0.8, textAlign: "center" },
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
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#8b64bb",
    backgroundColor: "#5c27a1",
    alignItems: "center",
    justifyContent: "center",
  },
  welcomeButtonText: { color: "#ffffff", fontSize: 14, lineHeight: 20, fontWeight: "600", textAlign: "center" },
  welcomePromise: { color: "#d8c8ed", fontSize: 12, lineHeight: 17, fontWeight: "700", textAlign: "center" },
  welcomeFootnote: { color: "#d8c8ed", fontSize: 13, lineHeight: 19, textAlign: "center" },
  orbitTop: {
    position: "absolute",
    width: 148,
    height: 148,
    borderRadius: 74,
    top: "10%",
    right: "13%",
    backgroundColor: "#45187f",
  },
  orbitMiddle: {
    position: "absolute",
    width: 250,
    height: 250,
    borderRadius: 125,
    top: "47%",
    left: "14%",
    backgroundColor: "#421778",
  },
  orbitBottom: {
    position: "absolute",
    width: 210,
    height: 210,
    borderRadius: 105,
    bottom: "6%",
    right: "1%",
    backgroundColor: "#472080",
  },
});
