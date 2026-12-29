# Product

<!-- impeccable:product-schema 1 -->

## Platform

adaptive

## Users
[Inferred from the codebase, not yet confirmed.] People who want to meet and chat with new people, matched by purpose, in a text and voice conversation. Screens include age gate, purpose selection, queue, conversation, voice call, stories, profile, verification and a moderation console.

## Product Purpose
[Inferred] Freendly (Friendly) is an Expo / React Native app for iOS, Android and web that matches people into friendly one-to-one conversations. Success means safe, kind conversations that people can leave at any time.

## Positioning
[Open decision: confirm what makes Freendly different from other chat and social apps.]

## Operating Context
Runs on iOS, Android and web (Expo web export deployed on Vercel). Voice calls use LiveKit. Backend URL comes from `EXPO_PUBLIC_API_URL`.

## Capabilities and Constraints
Age gate and verification flows, moderation console, text chat, voice call. Chat UI is built with react-native-gifted-chat, reanimated, gesture-handler and keyboard-controller (installed; not yet wired into screens). Familiar chat patterns from WhatsApp and Facebook Messenger are a stated reference for the UI.

## Brand Commitments
Name: Freendly / Friendly (spelling to be confirmed). Existing theme tokens live in `lib/theme.ts`.

## Evidence on Hand
Existing screens in `src/pages/` and shared UI in `components/ui.tsx`. No testimonials, metrics or user research on hand; do not fabricate any.

## Product Principles
[Inferred] Kindness and safety first; leaving a conversation is always one tap away; chat should feel instantly familiar.

## Accessibility & Inclusion
Inputs carry accessibility labels; keep that standard. No required standard established yet.
