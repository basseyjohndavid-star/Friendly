import Screen, { State } from "../../components/Screen";

/** For moderators only. Not linked: it needs a reports API and a moderator role first. */
export default function ModerationConsole() {
  return (
    <Screen title="Moderation">
      <State title="No report queue yet" text="Reports are not being stored, so there is nothing to review." />
    </Screen>
  );
}
