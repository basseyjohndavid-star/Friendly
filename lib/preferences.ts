export const PURPOSES = [
  { value: "just-talk", label: "Just talk", hint: "Easy, everyday chat" },
  { value: "make-friends", label: "Make friends", hint: "People to come back to" },
  { value: "deep-conversation", label: "Deep conversation", hint: "Bigger questions" },
  { value: "entertainment", label: "Entertainment", hint: "Jokes, games, gist" },
  { value: "need-someone-to-listen", label: "Need someone to listen", hint: "Say what is on your mind" },
  { value: "nigerian-lounge", label: "Nigerian Lounge", hint: "Home talk" },
];

export const INTERESTS = ["music", "sports", "technology", "school", "culture", "books", "work", "everyday"].map(
  (value) => ({ value, label: value[0].toUpperCase() + value.slice(1) }),
);

export const LANGUAGES: { value: "en" | "pcm"; label: string }[] = [
  { value: "en", label: "English" },
  { value: "pcm", label: "Nigerian Pidgin" },
];

export const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);

export const REPORT_REASONS = [
  { value: "harassment", label: "Harassment or bullying" },
  { value: "threat", label: "Threat or danger" },
  { value: "sexual", label: "Sexual content" },
  { value: "underage", label: "Age is not what it should be" },
  { value: "hate", label: "Hate speech" },
  { value: "spam", label: "Spam or scam" },
  { value: "other", label: "Something else" },
];
