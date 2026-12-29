import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Button, Card, Header, Notice, Row, Screen } from "../../components/ui";
import { space, useThemeColors } from "../../lib/theme";

type Severity = "high" | "medium" | "low";
type Action = "warn" | "suspend" | "ban" | "dismiss";
type Report = { id: string; severity: Severity; description: string; status: "open" | Action };

const SAMPLE_REPORTS: Report[] = [
  { id: "rep-101", severity: "high", description: "Inappropriate content in a voice call", status: "open" },
  { id: "rep-102", severity: "medium", description: "Repeated spam messages", status: "open" },
  { id: "rep-103", severity: "low", description: "Rude language", status: "open" },
];

const ACTION_LABEL: Record<Action, string> = { warn: "Warned", suspend: "Suspended", ban: "Banned", dismiss: "Dismissed" };

export default function ModerationConsole({ onBack }: { onBack: () => void }) {
  const colors = useThemeColors();
  const [reports, setReports] = useState<Report[]>(SAMPLE_REPORTS);
  const openCount = reports.filter((r) => r.status === "open").length;

  const act = (id: string, status: Report["status"]) =>
    setReports((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));

  const severityColor = (s: Severity) => (s === "high" ? colors.destructive : s === "medium" ? colors.primary : colors.mutedForeground);

  return (
    <Screen>
      <Header title="Moderation" subtitle={`${openCount} open report${openCount === 1 ? "" : "s"}`} onBack={onBack} />
      <Notice text="Showing sample reports until the moderation API is connected." />
      {reports.map((report) => (
        <Card key={report.id}>
          <Row style={styles.between}>
            <Text style={[styles.id, { color: colors.cardForeground }]}>{report.id}</Text>
            <Text style={[styles.severity, { color: severityColor(report.severity) }]}>{report.severity.toUpperCase()}</Text>
          </Row>
          <Text style={[styles.desc, { color: colors.cardForeground }]}>{report.description}</Text>
          {report.status === "open" ? (
            <View style={styles.actions}>
              <Row>
                <Button label="Warn" variant="secondary" onPress={() => act(report.id, "warn")} style={styles.flex} />
                <Button label="Suspend" variant="secondary" onPress={() => act(report.id, "suspend")} style={styles.flex} />
              </Row>
              <Row>
                <Button label="Dismiss" variant="ghost" onPress={() => act(report.id, "dismiss")} style={styles.flex} />
                <Button label="Ban" variant="destructive" onPress={() => act(report.id, "ban")} style={styles.flex} />
              </Row>
            </View>
          ) : (
            <Row style={styles.between}>
              <Text style={{ color: colors.mutedForeground }}>{ACTION_LABEL[report.status]}</Text>
              <Button label="Undo" variant="ghost" onPress={() => act(report.id, "open")} />
            </Row>
          )}
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  between: { justifyContent: "space-between" },
  id: { fontSize: 16, fontWeight: "700" },
  severity: { fontSize: 12, fontWeight: "700", letterSpacing: 0.5 },
  desc: { fontSize: 15, lineHeight: 22 },
  actions: { gap: space.stack },
  flex: { flex: 1 },
});
