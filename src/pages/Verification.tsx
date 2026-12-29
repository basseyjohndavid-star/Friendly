import { useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";

import { Button, Card, Header, Notice, Screen } from "../../components/ui";
import { space, useThemeColors } from "../../lib/theme";

export default function VerificationHandoff({ onContinue, onBack }: { onContinue: () => void; onBack: () => void }) {
  const colors = useThemeColors();
  const [consent, setConsent] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleContinue = () => {
    if (!consent) {
      setShowError(true);
      return;
    }
    onContinue();
  };

  return (
    <Screen
      footer={
        <View style={styles.actions}>
          <Button label="Back" variant="ghost" onPress={onBack} style={styles.flex} />
          <Button label="Continue" onPress={handleContinue} style={styles.flex} />
        </View>
      }
    >
      <Header
        title="Verify it's really you"
        subtitle="We check that every member is a real person so conversations stay safe. Nobody you talk to will ever see your face or ID."
      />
      <Card>
        <View style={styles.consentRow}>
          <Text style={[styles.consentText, { color: colors.cardForeground }]}>
            I consent to the facial and NIN verification process described in the privacy policy.
          </Text>
          <Switch
            accessibilityLabel="I consent to verification"
            value={consent}
            onValueChange={(next) => {
              setConsent(next);
              if (next) setShowError(false);
            }}
            trackColor={{ true: colors.primary, false: colors.border }}
          />
        </View>
      </Card>
      {showError ? <Notice tone="error" text="Please accept the verification consent to continue." /> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  consentRow: { flexDirection: "row", alignItems: "center", gap: space.item },
  consentText: { flex: 1, fontSize: 15, lineHeight: 22 },
  actions: { flexDirection: "row", gap: space.item },
  flex: { flex: 1 },
});
