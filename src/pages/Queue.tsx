import React from "react";
import { SafeAreaView, View, Text, Pressable, FlatList, StyleSheet, ScrollView } from "react-native";

interface MatchItem {
  id: string;
  name: string;
  position: number;
}

export default function QueueScreen({ onJoinCall }: { onJoinCall: () => void }) {
  const [queue, setQueue] = React.useState<MatchItem[]>([]);
  const [myPosition, setMyPosition] = React.useState<number | null>(null);

  // Mock data – replace with real API call later
  React.useEffect(() => {
    const mock: MatchItem[] = [
      { id: "1", name: "Alice", position: 3 },
      { id: "2", name: "Bob", position: 7 },
    ];
    setQueue(mock);
    setMyPosition(5); // example position
  }, []);

  const cancelMatching = () => {
    // TODO: call API to cancel
    alert("Matching cancelled");
  };

  const broadenPreferences = () => {
    // TODO: broaden search criteria
    alert("Preferences broadened");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>You're in the match queue</Text>
        <Text style={styles.subtitle}>Waiting for a compatible partner…</Text>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {queue.map((user) => (
          <View key={user.id} style={styles.userRow}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.position}>Position {user.position}</Text>
          </View>
        ))}
      </ScrollView>

      {myPosition !== null && (
        <View style={styles.myInfo}>
          <Text>Your position: {myPosition}</Text>
        </View>
      )}

      <View style={styles.actions}>
        <Pressable accessibilityRole="button" onPress={cancelMatching} style={styles.button}>
          <Text>Cancel</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={broadenPreferences} style={styles.button}>
          <Text>Broaden preferences</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onJoinCall} style={styles.button}>
          <Text>Voice call</Text>
        </Pressable>
      </View>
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
  list: {
    padding: 24,
  },
  userRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 8,
    backgroundColor: "var(--card-bg)",
    borderRadius: 8,
    marginBottom: 8,
  },
  userName: {
    fontFamily: "var(--font-body)",
    fontSize: 16,
    color: "var(--text-primary)",
  },
  position: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--text-secondary)",
  },
  myInfo: {
    padding: 16,
    backgroundColor: "var(--card-bg)",
    borderRadius: 8,
    marginBottom: 24,
    alignItems: "center",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    marginBottom: 24,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "var(--button-bg)",
    borderRadius: 8,
  },
});
