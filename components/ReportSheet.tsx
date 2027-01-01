import { useState } from "react";

import { api } from "../lib/api";
import { REPORT_REASONS } from "../lib/preferences";
import { Choices, Field, Toast } from "./Form";
import { Button } from "./Screen";
import Sheet from "./Sheet";

/** Sends a report to `path`; `extra` carries the reported message where there is one. */
export default function ReportSheet({ path, extra, onClose }: { path: string; extra?: object; onClose: () => void }) {
  const [category, setCategory] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const send = () =>
    api("POST", path, { category, note, ...extra }).then(() => setSent(true), (e: Error) => setError(e.message));

  return (
    <Sheet title="Report" onClose={onClose}>
      {sent ? (
        <>
          <Toast text="Report sent. A moderator will look at it. Reports are not reviewed around the clock." />
          <Button label="Done" onPress={onClose} />
        </>
      ) : (
        <>
          <Choices options={REPORT_REASONS} value={category} onChange={setCategory} />
          <Field label="Anything else (optional)" value={note} onChangeText={setNote} maxLength={500} />
          <Toast text={error} bad />
          <Button label="Send report" onPress={send} />
        </>
      )}
    </Sheet>
  );
}
