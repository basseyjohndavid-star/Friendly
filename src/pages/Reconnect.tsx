import { StyleSheet, View } from "react-native";

import { Button, Header, Screen } from "../../components/ui";
import { space } from "../../lib/theme";

export default function ReconnectPrompt({ onAccept, onDecline }: { onAccept: () => void; onDecline: () => void }) {
  return (
    <Screen scroll={false}>
      <View style={styles.center}>
        <Header
          title="Talk again?"
          subtitle="If you both say yes, you'll be able to reconnect with this person later. They won't know if you say no."
        />
      </View>
      <View style={styles.actions}>
        <Button label="Yes, reconnect" onPress={onAccept} />
        <Button label="No, thanks" variant="ghost" onPress={onDecline} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center" },
  actions: { gap: space.item },
});
