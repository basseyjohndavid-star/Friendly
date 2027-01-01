import { useState } from "react";

import Screen from "../../components/Screen";
import type { Profile } from "../../lib/api";
import PurposeSelection from "./PurposeSelection";
import UsernameAvatar from "./UsernameAvatar";
import Verification from "./Verification";

/** The three steps after sign-up. People who already picked a name start at the step they are missing. */
export default function Onboarding({ me, reload, onDone }: { me: Profile; reload: () => Promise<unknown>; onDone: () => void }) {
  const [step, setStep] = useState(me.username ? 2 : 1);
  const advance = (to: number) => reload().then(() => setStep(to));

  return (
    <Screen title={`Step ${step} of 3`}>
      {step === 1 ? (
        <UsernameAvatar initial={me.displayName} onDone={() => advance(2)} />
      ) : step === 2 ? (
        <Verification status={me.verificationStatus} onDone={() => advance(3)} />
      ) : (
        <PurposeSelection me={me} onDone={() => reload().then(onDone)} />
      )}
    </Screen>
  );
}
