import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import ChatListItem from "../../components/chat/ChatListItem";
import { Choices, Field, Toast } from "../../components/Form";
import Screen, { Button, State } from "../../components/Screen";
import Sheet from "../../components/Sheet";
import { api } from "../../lib/api";
import { useThemeColors } from "../../lib/theme";

type Data = {
  groups: { id: string; name: string; lastText: string | null; lastKind: string | null }[];
  discover: { id: string; name: string; members: number }[];
};

export default function Groups({ onNavigate }: { onNavigate: (to: string) => void }) {
  const colors = useThemeColors();
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sheet, setSheet] = useState<"new" | "join" | null>(null);
  const [name, setName] = useState("");
  const [privacy, setPrivacy] = useState<"private" | "public">("private");
  const [code, setCode] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const load = () =>
    api<Data>("GET", "/groups").then(
      (next) => {
        setData(next);
        setError(null);
      },
      (e: Error) => setError(e.message),
    );
  useEffect(() => {
    load();
    const poll = setInterval(load, 15000);
    return () => clearInterval(poll);
  }, []);

  const open = (id: string) => onNavigate(`/group?id=${id}`);
  const enter = (path: string, body: object) =>
    api<{ id: string }>("POST", path, body).then(
      (r) => open(r.id),
      (e: Error) => (sheet ? setFormError(e.message) : setError(e.message)),
    );
  const show = (next: "new" | "join") => {
    setFormError(null);
    setSheet(next);
  };

  return (
    <Screen title="Groups">
      <View style={styles.actions}>
        <Button label="New group" onPress={() => show("new")} />
        <Button quiet label="Join with a code" onPress={() => show("join")} />
      </View>
      {error ? <View style={styles.pad}><Toast text={error} bad /></View> : null}
      {!data ? (
        <State loading={!error} action={error ? <Button label="Try again" onPress={load} /> : null} />
      ) : (
        <>
          {data.groups.map((g) => (
            <ChatListItem
              key={g.id}
              name={g.name}
              preview={g.lastKind === "image" ? "Photo" : g.lastKind === "poll" ? `Poll: ${g.lastText}` : g.lastText ?? "No recent messages"}
              time=""
              onPress={() => open(g.id)}
            />
          ))}
          {!data.groups.length ? <State title="No groups yet" text="Start one, or join with an invite code." /> : null}
          {data.discover.length ? (
            <>
              <Text style={[styles.heading, { color: colors.mutedForeground }]}>Public groups</Text>
              {data.discover.map((g) => (
                <ChatListItem
                  key={g.id}
                  name={g.name}
                  preview={`${g.members} ${g.members === 1 ? "member" : "members"} · Tap to join`}
                  time=""
                  onPress={() => enter("/groups/join", { groupId: g.id })}
                />
              ))}
            </>
          ) : null}
        </>
      )}
      {sheet === "new" ? (
        <Sheet title="New group" onClose={() => setSheet(null)}>
          <Field label="Group name" value={name} onChangeText={setName} maxLength={40} />
          <Choices
            value={privacy}
            onChange={setPrivacy}
            options={[
              { value: "private", label: "Private", hint: "Invite only" },
              { value: "public", label: "Public", hint: "Anyone your age group can join" },
            ]}
          />
          <Toast text={formError} bad />
          <Button label="Create group" onPress={() => enter("/groups", { name, privacy })} />
        </Sheet>
      ) : null}
      {sheet === "join" ? (
        <Sheet title="Join with a code" onClose={() => setSheet(null)}>
          <Field label="Invite code" value={code} onChangeText={setCode} autoCapitalize="none" />
          <Toast text={formError} bad />
          <Button label="Join" onPress={() => enter("/groups/join", { code })} />
        </Sheet>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  actions: { flexDirection: "row", flexWrap: "wrap", gap: 8, padding: 12 },
  pad: { paddingHorizontal: 16 },
  heading: { fontSize: 13, fontWeight: "700", paddingHorizontal: 16, paddingTop: 20, paddingBottom: 4 },
});
