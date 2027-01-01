import { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { io } from "socket.io-client";

import AppHeader, { HeaderButton } from "../../components/AppHeader";
import Avatar from "../../components/chat/Avatar";
import Composer from "../../components/chat/Composer";
import MessageList from "../../components/chat/MessageList";
import type { ChatMessage } from "../../components/chat/types";
import { Field, Toast } from "../../components/Form";
import { Photo, Poll } from "../../components/group/Attachments";
import GroupInfo, { type Group, type Member } from "../../components/group/GroupInfo";
import { pickImage } from "../../components/group/pickImage";
import Icon from "../../components/Icon";
import ReportSheet from "../../components/ReportSheet";
import { Button, State } from "../../components/Screen";
import Sheet from "../../components/Sheet";
import { api, API_URL, getToken, getUserId } from "../../lib/api";
import { useThemeColors } from "../../lib/theme";

type Row = {
  id: string;
  sender: string;
  author: string;
  kind: "text" | "image" | "poll";
  text: string;
  options: string[] | null;
  createdAt: string;
  votes: Record<string, number> | null;
  myVote: number | null;
};
type Data = {
  group: Group;
  members: Member[];
  addable: { id: string; name: string }[];
  messages: Row[];
  can: { images: boolean; calls: boolean };
};

export default function GroupChat({ groupId, onBack, onCall }: { groupId: string; onBack: () => void; onCall: () => void }) {
  const colors = useThemeColors();
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sheet, setSheet] = useState<"info" | "attach" | "poll" | null>(null);
  const [report, setReport] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [choices, setChoices] = useState(["", ""]);
  const base = `/groups/${encodeURIComponent(groupId)}`;
  const reload = useRef(() => {});
  reload.current = () => {
    api<Data>("GET", base).then(
      (next) => {
        setData(next);
        setError(null);
      },
      (e: Error) => setError(e.message),
    );
  };

  useEffect(() => {
    const refresh = () => reload.current();
    refresh();
    const socket = io(new URL(API_URL).origin, { auth: { token: getToken() } });
    socket.on("connect", () => socket.emit("join-group", groupId, refresh));
    socket.on("group-changed", refresh);
    // The socket can miss events on a weak connection.
    const poll = setInterval(refresh, 15000);
    return () => {
      clearInterval(poll);
      socket.disconnect();
    };
  }, [groupId]);

  const run = (method: string, path: string, body?: object) =>
    api(method, `${base}${path}`, body).then(
      () => {
        reload.current();
        return true;
      },
      (e: Error) => {
        setError(e.message);
        setSheet(null);
        return false;
      },
    );

  if (!data) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.background }]}>
        <AppHeader title="Group" onBack={onBack} />
        <State loading={!error} text={error ?? undefined} />
      </View>
    );
  }

  const { group, can } = data;
  const myId = getUserId();
  const messages: ChatMessage[] = data.messages.map((m) => ({
    id: m.id,
    text: m.text,
    at: Date.parse(m.createdAt),
    mine: m.sender === myId,
    author: m.sender === myId ? undefined : m.author,
    status: "sent",
    extra:
      m.kind === "image" ? (
        <Photo path={`${base}/messages/${m.id}/image`} />
      ) : m.kind === "poll" ? (
        <Poll
          options={m.options ?? []}
          votes={m.votes}
          myVote={m.myVote}
          onVote={(choice) => run("POST", `/messages/${m.id}/vote`, { choice })}
        />
      ) : undefined,
  }));

  const sendPhoto = () => {
    setSheet(null);
    pickImage().then((picked) => picked && run("POST", "/messages", { kind: "image", ...picked }), (e: Error) => setError(e.message));
  };

  const sendPoll = () =>
    run("POST", "/messages", { kind: "poll", text: question, options: choices }).then((ok) => {
      if (!ok) return;
      setSheet(null);
      setQuestion("");
      setChoices(["", ""]);
    });

  return (
    <View style={styles.screen}>
      <AppHeader
        title={group.name}
        subtitle={data.members.map((m) => (m.id === myId ? "You" : m.name)).join(", ")}
        onBack={onBack}
        leading={<Avatar name={group.name} size={38} />}
        trailing={
          <>
            {can.calls ? <HeaderButton icon="call" label="Group voice call" onPress={onCall} /> : null}
            <HeaderButton icon="more" label="Group info" onPress={() => setSheet("info")} />
          </>
        }
      />
      <MessageList
        messages={messages}
        notice="Messages disappear after 24 hours. Hold a message to report it."
        onHold={(m) => setReport(m.id)}
      />
      {error ? <Text style={[styles.error, { color: colors.destructive, backgroundColor: colors.background }]}>{error}</Text> : null}
      <Composer
        disabled={group.adminsOnlyPost && !group.admin}
        onSend={(text) => run("POST", "/messages", { kind: "text", text })}
        leading={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add a poll or photo"
            disabled={group.adminsOnlyPost && !group.admin}
            onPress={() => setSheet("attach")}
            style={styles.attach}
          >
            <Icon name="plus" color={colors.primary} />
          </Pressable>
        }
      />
      {sheet === "info" ? (
        <GroupInfo
          group={group}
          members={data.members}
          addable={data.addable}
          myId={myId}
          run={run}
          onLeave={() => api("DELETE", `${base}/members/${myId}`).then(onBack, (e: Error) => setError(e.message))}
          onClose={() => setSheet(null)}
        />
      ) : null}
      {sheet === "attach" ? (
        <Sheet title="Add to the chat" onClose={() => setSheet(null)}>
          <Button label="Create a poll" onPress={() => setSheet("poll")} />
          {can.images ? <Button quiet label="Send a photo" onPress={sendPhoto} /> : <Toast text="Photos are not switched on." />}
        </Sheet>
      ) : null}
      {sheet === "poll" ? (
        <Sheet title="New poll" onClose={() => setSheet(null)}>
          <Field label="Question" value={question} onChangeText={setQuestion} maxLength={200} />
          {choices.map((choice, i) => (
            <Field
              key={i}
              label={`Choice ${i + 1}`}
              value={choice}
              maxLength={100}
              onChangeText={(text) => setChoices(choices.map((c, j) => (j === i ? text : c)))}
            />
          ))}
          {choices.length < 6 ? <Button quiet label="Add a choice" onPress={() => setChoices([...choices, ""])} /> : null}
          <Button label="Send poll" onPress={sendPoll} />
        </Sheet>
      ) : null}
      {report ? <ReportSheet path={`${base}/messages/${report}/report`} onClose={() => setReport(null)} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, minHeight: 0 },
  error: { textAlign: "center", padding: 8 },
  attach: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
});
