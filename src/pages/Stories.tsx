import Screen, { State } from "../../components/Screen";

export default function Stories() {
  return (
    <Screen title="Voice stories">
      <State
        title="Voice stories are not available yet"
        text="When they open, you will be able to share up to 60 seconds of audio that disappears after 24 hours."
      />
    </Screen>
  );
}
