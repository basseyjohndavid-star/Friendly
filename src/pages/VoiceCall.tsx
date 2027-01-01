import Screen, { Button, State } from "../../components/Screen";

export type CallProps = { conversationId?: string; groupId?: string; onBack: () => void };

/** Calls run in the web app only for now; phones need LiveKit's native SDK. */
export default function VoiceCall({ onBack }: CallProps) {
  return (
    <Screen title="Voice call" onBack={onBack}>
      <State title="Calls are available in the web app" action={<Button label="Back to chat" onPress={onBack} />} />
    </Screen>
  );
}
