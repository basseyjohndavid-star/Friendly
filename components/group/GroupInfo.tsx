import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useThemeColors } from "../../lib/theme";
import Avatar from "../chat/Avatar";
import { Choices, Field } from "../Form";
import { Button } from "../Screen";
import Sheet from "../Sheet";

export type Group = {
  id: string;
  name: string;
  privacy: "public" | "private";
  adminsOnlyPost: boolean;
  admin: boolean;
  inviteCode: string | null;
};
export type Member = { id: string; name: string; role: "admin" | "member" };

type Props = {
  group: Group;
  members: Member[];
  addable: { id: string; name: string }[];
  myId: string | null;
  /** Runs a change and reloads the group. */
  run: (method: string, path: string, body?: object) => void;
  onLeave: () => void;
  onClose: () => void;
};

export default function GroupInfo({ group, members, addable, myId, run, onLeave, onClose }: Props) {
  const colors = useThemeColors();
  const [name, setName] = useState(group.name);
  const [open, setOpen] = useState<string | null>(null);
  const heading = [styles.heading, { color: colors.foreground }];
  const muted = [styles.muted, { color: colors.mutedForeground }];

  return (
    <Sheet title={group.name} onClose={onClose}>
      {group.inviteCode ? <Text selectable style={muted}>Invite code: {group.inviteCode}</Text> : null}
      <Text style={heading}>{members.length} {members.length === 1 ? "member" : "members"}</Text>
      {members.map((m) => (
        <View key={m.id} style={styles.person}>
          <Pressable
            accessibilityRole="button"
            disabled={!group.admin || m.id === myId}
            onPress={() => setOpen(open === m.id ? null : m.id)}
            style={styles.row}
          >
            <Avatar name={m.name} size={36} />
            <Text style={[styles.name, { color: colors.foreground }]}>{m.id === myId ? "You" : m.name}</Text>
            {m.role === "admin" ? <Text style={[styles.badge, { color: colors.primary }]}>Group admin</Text> : null}
          </Pressable>
          {open === m.id ? (
            <View style={styles.actions}>
              <Button
                quiet
                label={m.role === "admin" ? "Remove as admin" : "Make admin"}
                onPress={() => run("PATCH", `/members/${m.id}`, { role: m.role === "admin" ? "member" : "admin" })}
              />
              <Button quiet label="Remove from group" onPress={() => run("DELETE", `/members/${m.id}`)} />
            </View>
          ) : null}
        </View>
      ))}

      {group.admin ? (
        <>
          <Text style={heading}>Add people</Text>
          {addable.length ? (
            addable.map((p) => (
              <Button key={p.id} quiet label={`Add ${p.name}`} onPress={() => run("POST", "/members", { userId: p.id })} />
            ))
          ) : (
            <Text style={muted}>You can add people you have both reconnected with. Others can join with the invite code.</Text>
          )}
          <Text style={heading}>Group settings</Text>
          <Field label="Group name" value={name} onChangeText={setName} maxLength={40} />
          {name.trim() !== group.name ? <Button label="Save name" onPress={() => run("PATCH", "", { name })} /> : null}
          <Choices
            label="Who can find it"
            value={group.privacy}
            onChange={(privacy) => run("PATCH", "", { privacy })}
            options={[
              { value: "private", label: "Private" },
              { value: "public", label: "Public" },
            ]}
          />
          <Choices
            label="Who can send messages"
            value={group.adminsOnlyPost ? "admins" : "all"}
            onChange={(v) => run("PATCH", "", { adminsOnlyPost: v === "admins" })}
            options={[
              { value: "all", label: "Everyone" },
              { value: "admins", label: "Admins only" },
            ]}
          />
        </>
      ) : null}
      <Button quiet label="Leave group" onPress={onLeave} />
    </Sheet>
  );
}

const styles = StyleSheet.create({
  heading: { fontSize: 14, fontWeight: "700", marginTop: 8 },
  muted: { fontSize: 13, lineHeight: 18 },
  person: { gap: 8 },
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  name: { flex: 1, fontSize: 15, fontWeight: "600" },
  badge: { fontSize: 12, fontWeight: "700" },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
});
