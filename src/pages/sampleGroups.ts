import type { ChatMessage } from "../../components/chat/types";

// Example content for the group chat preview. Remove when groups have a backend.
const ago = (minutes: number) => Date.now() - minutes * 60000;

export const SAMPLE_GROUPS: { id: string; name: string; members: string[]; messages: ChatMessage[] }[] = [
  {
    id: "lounge",
    name: "Nigerian Lounge",
    members: ["Quiet Mango", "Night Owl", "You"],
    messages: [
      { id: "1", author: "Quiet Mango", text: "Who dey awake?", at: ago(14), mine: false },
      { id: "2", author: "Night Owl", text: "I dey. Light just come back.", at: ago(12), mine: false },
      { id: "3", text: "Same here. How una day go?", at: ago(9), mine: true, status: "sent" },
      { id: "4", author: "Quiet Mango", text: "Long one, but we thank God.", at: ago(6), mine: false },
    ],
  },
  {
    id: "deep",
    name: "Deep Conversation",
    members: ["Blue Kite", "You"],
    messages: [
      { id: "1", author: "Blue Kite", text: "What is something you changed your mind about this year?", at: ago(40), mine: false },
    ],
  },
];
