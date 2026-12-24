import React from "react";
import { SafeAreaView, View, Text, Pressable, FlatList, StyleSheet } from "react-native";

// Theme import (two‑line starter)
import { getTheme, applyTheme } from "theme-factory";
const theme = getTheme("Tech Innovation");
applyTheme(theme);

export default function ModerationConsole({ navigation }: { navigation: any }) {
  const [cases, setCases] = React.useState<any[]>([]);

  React.useEffect(() => {
    // TODO: fetch reports from API
    setCases([
      { id: "1", reportId: "rep-101", severity: "high", description: "Inappropriate content", status: "open" },
      { id: "2", reportId: "rep-102", severity: "medium", description: "Spam", status: "resolved" },
    ]);
  }, []);

  const handleAction = (caseId: string, action: "warn" | "suspend" | "ban") => {
    // TODO: call moderation API
    alert(`Case ${caseId} – ${action}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Moderation Console</Text>
        <Text style={styles.subtitle}>Ops‑only report handling</Text>
      </View>

      <FlatList
        data={cases}
        keyItem={({ id }) => id}
        renderItem={({ item }) => (
          <View style={styles.caseItem}>
            <Text style={styles.caseId}>{item.reportId}</Text>
            <Text style={styles.caseSeverity}>Severity: {item.severity}</Text>
            <Text style={styles.caseDesc}>{item.description}</Text>
            <Text style={styles.caseStatus}>Status: {item.status}</Text>
            <View style={styles.actions}>
              <Pressable title="Warn" onPress={() => handleAction(item.id, "warn")} style={styles.btn} />
              <Pressable title="Suspend" onPress={() => handleAction(item.id, "suspend")} style={styles.btn} />
              <Pressable title="Ban" onPress={() => handleAction(item.id, "ban")} style={styles.btn} />
            </View>
          </View>
        )}
       .ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      <Pressable title="Refresh" style={styles.refresh} onPress={() => setCases([])} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "var(--bg-primary)",
    color: "var(--text-primary)",
  },
  header: {
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: "var(--border-color)",
  },
  title: {
    fontFamily: "var(--font-display)",
    fontSize: 22,
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--text-secondary)",
  },
  caseItem: {
    padding: 16,
    backgroundColor: "var(--card-bg)",
    borderRadius: 8,
    marginBottom: 8,
  },
  caseId: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--text-primary)",
  },
  caseSeverity: {
    fontFamily: "var(--font-body)",
    fontSize: 12,
    color: "var(--text-secondary)",
    marginHorizontal: 8,
  },
  caseDesc: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--text-primary)",
  },
  caseStatus: {
    fontFamily: "var(--font-body)",
    fontSize: 12,
    color: "var(--text-secondary)",
  },
  actions: {
    flexDirection: "row",
    gap: 6,
    marginTop: 8,
  },
  btn: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    backgroundColor: "var(--button-bg)",
    borderRadius: 4,
  },
  refresh: {
    margin: 24,
    paddingVertical: 12,
    backgroundColor: "var(--button-bg)",
    borderRadius: 8,
  },
});
