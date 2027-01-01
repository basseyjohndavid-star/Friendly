import type { ReactNode } from "react";

export type ChatMessage = {
  id: string;
  clientKey?: string | null;
  text: string;
  at: number;
  mine: boolean;
  /** Set in group chats, for other people's messages. */
  author?: string;
  /** A poll or photo shown under the text. */
  extra?: ReactNode;
  status?: "sending" | "sent" | "failed";
};

export const DAY_MS = 24 * 60 * 60 * 1000;

export const clock = (at: number) => new Date(at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export function dayLabel(at: number) {
  const day = new Date(at).toDateString();
  if (day === new Date().toDateString()) return "Today";
  return day === new Date(Date.now() - DAY_MS).toDateString() ? "Yesterday" : day;
}
