import { Text, View } from "react-native";

/** Calls run in the web app only for now; phones need LiveKit's native SDK. */
export default function VoiceCall(_props: { onFindAnother: () => void; onBackToChat: () => void }) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 24 }}>
      <Text>Voice calls are available in the web app.</Text>
    </View>
  );
}
