import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Button, Card, Field, Header, Notice, Screen } from "../../components/ui";
import { space, useThemeColors } from "../../lib/theme";

export type Story = { id: string; text: string; createdAt: number };

const MAX_LENGTH = 280;
const DAY_MS = 24 * 60 * 60 * 1000;

function hoursLeft(createdAt: number): number {
  return Math.max(0, Math.ceil((createdAt + DAY_MS - Date.now()) / (60 * 60 * 1000)));
}

export default function StoriesScreen({
  stories,
  onPublish,
  onBack,
}: {
  stories: Story[];
  onPublish: (text: string) => void;
  onBack: () => void;
}) {
  const colors = useThemeColors();
  const [text, setText] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const active = stories.filter((s) => hoursLeft(s.createdAt) > 0);

  const publish = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onPublish(trimmed);
    setText("");
    setNotice("Story published. It disappears in 24 hours.");
  };

  return (
    <Screen>
      <Header title="Stories" subtitle="Share a short update with your connections. Stories expire after 24 hours." onBack={onBack} />
      <Field
        label="New story"
        value={text}
        onChangeText={(v) => {
          setText(v);
          setNotice(null);
        }}
        placeholder="What's on your mind?"
        multiline
        maxLength={MAX_LENGTH}
        hint={`${text.length}/${MAX_LENGTH}`}
      />
      <Button label="Publish story" onPress={publish} disabled={!text.trim()} />
      {notice ? <Notice tone="success" text={notice} /> : null}

      <View style={styles.list}>
        <Text style={[styles.section, { color: colors.foreground }]}>Your active stories</Text>
        {active.length === 0 ? (
          <Text style={{ color: colors.mutedForeground }}>Nothing yet. Your published stories will appear here.</Text>
        ) : (
          active.map((story) => (
            <Card key={story.id}>
              <Text style={[styles.storyText, { color: colors.cardForeground }]}>{story.text}</Text>
              <Text style={[styles.meta, { color: colors.mutedForeground }]}>
                Expires in {hoursLeft(story.createdAt)}h
              </Text>
            </Card>
          ))
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: space.item },
  section: { fontSize: 18, fontWeight: "600" },
  storyText: { fontSize: 16, lineHeight: 23 },
  meta: { fontSize: 13 },
});
