import { ScrollView, StyleSheet, Text, View, Pressable, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import BrandLogo from "../../components/BrandLogo";
import { useThemeColors } from "../../lib/theme";

const PANEL = "#35126c";

type LandingProps = { signedIn: boolean; onSignUp: () => void; onLogIn: () => void };

// Only promises the app keeps today belong here.
const PROMISES = [
  ["No photos, no video", "People know you by the name you choose. Calls are voice only."],
  ["Adults and teens stay apart", "Anyone 13 to 17 is only matched with other teens. Under 13s cannot join."],
  ["Private details stay private", "Your email and date of birth are not shown to the people you talk to."],
  ["Not a dating app", "No followers and no popularity counts. Just someone to talk to."],
];

export default function LandingPage({ signedIn, onSignUp, onLogIn }: LandingProps) {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  const wide = useWindowDimensions().width >= 860;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={styles.page}>
      <View style={[styles.hero, { paddingTop: insets.top + 24 }]}>
        <View style={[styles.column, wide && styles.heroWide]}>
          <View style={wide ? styles.half : undefined}>
            <BrandLogo onDark />
            <Text accessibilityRole="header" style={[styles.title, wide && styles.titleWide]}>
              No faces. Just conversations.
            </Text>
            <Text style={styles.lead}>
              Meet someone new and talk, without posting a photo or showing your face.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={onSignUp}
              style={({ pressed }) => [styles.button, styles.primary, pressed && styles.pressed]}
            >
              <Text style={styles.primaryText}>{signedIn ? "Find someone to talk to" : "Create your account"}</Text>
            </Pressable>
            {signedIn ? null : (
              <Pressable
                accessibilityRole="button"
                onPress={onLogIn}
                style={({ pressed }) => [styles.button, styles.secondary, pressed && styles.pressed]}
              >
                <Text style={styles.secondaryText}>Log in</Text>
              </Pressable>
            )}
          </View>

          <View
            style={[styles.sample, wide && styles.half]}
            accessibilityLabel="Example of a conversation between two people using chosen names"
          >
            <Bubble name="Quiet Mango" text="Long day. I just want to talk about anything but work." />
            <Bubble name="Night Owl" text="Deal. What is the best thing you ate this week?" mine />
            <Bubble name="Quiet Mango" text="Suya from the man by my junction. No contest." />
            <Text style={styles.sampleNote}>An example conversation</Text>
          </View>
        </View>
      </View>

      <View style={[styles.column, styles.details]}>
        <Text accessibilityRole="header" style={[styles.heading, { color: colors.foreground }]}>
          Safety and privacy
        </Text>
        {PROMISES.map(([title, text]) => (
          <View key={title} style={[styles.promise, { borderTopColor: colors.border }]}>
            <Text style={[styles.promiseTitle, { color: colors.foreground }]}>{title}</Text>
            <Text style={[styles.promiseText, { color: colors.mutedForeground }]}>{text}</Text>
          </View>
        ))}
        <Text style={[styles.promiseText, styles.platforms, { color: colors.mutedForeground }]}>
          Freendly works in your phone or computer browser.
        </Text>
      </View>
    </ScrollView>
  );
}

function Bubble({ name, text, mine = false }: { name: string; text: string; mine?: boolean }) {
  return (
    <View style={[styles.bubbleRow, mine && styles.bubbleRowMine]}>
      <View style={[styles.avatar, { backgroundColor: mine ? "#23c5d5" : "#c9a8f0" }]}>
        <Text style={styles.avatarText}>{name[0]}</Text>
      </View>
      <View style={[styles.bubble, mine ? styles.bubbleMine : styles.bubbleTheirs]}>
        <Text style={styles.bubbleName}>{name}</Text>
        <Text style={styles.bubbleText}>{text}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flexGrow: 1 },
  hero: { backgroundColor: PANEL, paddingHorizontal: 24, paddingBottom: 40 },
  column: { width: "100%", maxWidth: 1040, alignSelf: "center" },
  heroWide: { flexDirection: "row", alignItems: "center", gap: 64, paddingVertical: 48 },
  half: { flex: 1 },
  title: { color: "#ffffff", fontSize: 40, lineHeight: 46, fontWeight: "800", letterSpacing: -1.2, marginTop: 36 },
  titleWide: { fontSize: 60, lineHeight: 64, letterSpacing: -2 },
  lead: { color: "#eee7f6", fontSize: 17, lineHeight: 25, marginTop: 14, marginBottom: 28, maxWidth: 420 },
  button: { minHeight: 52, borderRadius: 14, alignItems: "center", justifyContent: "center", paddingHorizontal: 24 },
  primary: { backgroundColor: "#ffffff" },
  primaryText: { color: PANEL, fontSize: 16, fontWeight: "700" },
  secondary: { marginTop: 12, borderWidth: 1, borderColor: "#8b64bb" },
  secondaryText: { color: "#ffffff", fontSize: 16, fontWeight: "600" },
  pressed: { opacity: 0.78 },
  sample: { marginTop: 36, gap: 12 },
  sampleNote: { color: "#d8c8ed", fontSize: 12, textAlign: "center", marginTop: 4 },
  bubbleRow: { flexDirection: "row", alignItems: "flex-end", gap: 8 },
  bubbleRowMine: { flexDirection: "row-reverse" },
  avatar: { width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  avatarText: { color: PANEL, fontSize: 14, fontWeight: "800" },
  bubble: { maxWidth: "80%", borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10 },
  bubbleTheirs: { backgroundColor: "#ffffff", borderBottomLeftRadius: 4 },
  bubbleMine: { backgroundColor: "#e9dcfa", borderBottomRightRadius: 4 },
  bubbleName: { color: "#5c27a1", fontSize: 12, fontWeight: "700", marginBottom: 2 },
  bubbleText: { color: "#231b2f", fontSize: 15, lineHeight: 21 },
  details: { maxWidth: 640, paddingHorizontal: 24, paddingTop: 40, paddingBottom: 48 },
  heading: { fontSize: 24, fontWeight: "700", letterSpacing: -0.5, marginBottom: 16 },
  promise: { borderTopWidth: 1, paddingVertical: 16, gap: 4 },
  promiseTitle: { fontSize: 16, fontWeight: "700" },
  promiseText: { fontSize: 15, lineHeight: 22 },
  platforms: { marginTop: 16 },
});
