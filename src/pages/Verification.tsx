import { useState } from "react";
import { Linking, StyleSheet, Text, View } from "react-native";

import { Choices, Toast } from "../../components/Form";
import { Button } from "../../components/Screen";
import { api, type Profile } from "../../lib/api";
import { useThemeColors } from "../../lib/theme";

export const VERIFICATION_LABEL: Record<Profile["verificationStatus"], string> = {
  not_started: "Not verified yet",
  awaiting_provider: "Consent saved. Verification is not open yet.",
  pending: "Verification in progress",
  verified: "Verified",
  failed: "Verification failed. You can try again.",
};

/** Step 2: why, consent, handoff and status. Freendly keeps the result only. */
export default function Verification({ status, onDone }: { status: Profile["verificationStatus"]; onDone: () => void }) {
  const colors = useThemeColors();
  const [agreed, setAgreed] = useState<string[]>([]);
  const [current, setCurrent] = useState(status);
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const text = [styles.text, { color: colors.mutedForeground }];

  const start = () =>
    api<{ status: Profile["verificationStatus"]; url: string | null }>("POST", "/verification/start", {
      consent: agreed.length > 0,
    }).then(
      (r) => {
        setError(null);
        setCurrent(r.status);
        setUrl(r.url);
        if (r.url) Linking.openURL(r.url);
      },
      (e: Error) => setError(e.message),
    );

  return (
    <View style={styles.body}>
      <Text style={[styles.heading, { color: colors.foreground }]}>Verify that you are a real person</Text>
      <Text style={text}>
        A face or NIN check helps keep adults and teens apart and stops banned people coming back. A verification
        provider does the check. Other members never see your NIN, your face or your real name. Freendly stores only the
        result.
      </Text>
      <Text style={[styles.status, { color: colors.foreground }]}>Status: {VERIFICATION_LABEL[current]}</Text>
      {current === "not_started" || current === "failed" ? (
        <>
          <Choices
            options={[{ value: "yes", label: "I agree to be verified by a provider" }]}
            value={agreed}
            onChange={() => setAgreed(agreed.length ? [] : ["yes"])}
          />
          <Button label="Start verification" onPress={start} />
        </>
      ) : null}
      {url ? <Button label="Open the verification provider" onPress={() => Linking.openURL(url)} /> : null}
      <Toast text={error} bad />
      <Button quiet label={current === "not_started" ? "Skip for now" : "Continue"} onPress={onDone} />
    </View>
  );
}

const styles = StyleSheet.create({
  body: { padding: 24, gap: 16 },
  heading: { fontSize: 24, fontWeight: "700" },
  text: { fontSize: 15, lineHeight: 22 },
  status: { fontSize: 15, fontWeight: "600" },
});
