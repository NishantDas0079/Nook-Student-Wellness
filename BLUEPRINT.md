# Nook: Anonymous Student Well-being Blueprint

## 1. Project Concept
**Nook** is a digital sanctuary designed specifically for the unique pressures of college life. It provides an anonymous, low-friction space for students to offload emotional burdens, receive empathetic AI-driven support, and connect with peers facing similar struggles—all without the fear of social judgment or permanent digital footprints.

### The Problem
*   **Stigma**: Students fear that admitting struggle will affect their social standing or future career.
*   **Access**: Professional counseling centers are often overbooked or feel "too formal" for everyday stress.
*   **Loneliness**: Despite being surrounded by thousands, students often feel their specific struggles (burnout, homesickness, social anxiety) are unique and alienating.

### The Solution: "Privacy-First Empathy"
Nook bridges the gap between bottling things up and professional therapy. It offers a "soft landing" for emotions through three pillars:
1.  **AI Solace**: Instant, non-judgmental empathy from Lumi (AI Guide).
2.  **Shared Experience**: Anonymous "Vent Wall" and "Support Circles" to normalize struggle.
3.  **Mindful Awareness**: Low-effort mood tracking to identify patterns.

---

## 2. App Identity
*   **Name**: Nook
*   **Tagline**: Your safe corner on campus.
*   **Mission Statement**: To move mental well-being from a clinical chore to a comforting community experience for every student.
*   **Core Value Proposition**: The freedom of anonymity combined with the warmth of human-like support.
*   **Target Users**: College students (18-24) experiencing high stress, academic pressure, or social transition.
*   **Emotional Promise**: "You are heard, you are not alone, and your identity stays yours."
*   **Elevator Pitch**: Nook is an anonymous social-wellbeing app for students to vent, track moods, and get AI support without the pressure of a public profile.

---

## 3. Product Features & Screen Breakdown

### Core Features
1.  **Ghost Onboarding**: Users enter their university (for community context) and get a randomly generated "Totem" (e.g., *Cozy Capybara*). No emails, no real names.
2.  **Vibe Check (Mood Tracker)**: A 3-second ritual to log mood, energy, and primary stressor.
3.  **The Vent Wall**: A feed of anonymous "Leaves" (short posts). Users can "Echo" (upvote for support) but cannot leave toxic comments.
4.  **Lumi (AI Guide)**: A dedicated chat interface powered by Gemini. Lumi doesn't diagnose; it listens, validates, and provides gentle grounding techniques.
5.  **Support Circles**: Temporary, topic-based chat rooms that open based on shared stressors (e.g., "The Midterm Hive", "Homesick Hub").
6.  **The Beacon (Emergency)**: One-tap access to campus security, local hotlines, and professional counseling directories.

### UI Screen Breakdown

| Screen | Purpose | Key Elements |
| :--- | :--- | :--- |
| **Welcome** | Establish mood and trust | Soft motion background, core promise, "Enter Stealth Mode" button. |
| **Onboarding** | Identity creation | University selector, Totem generator, Privacy Pledge. |
| **Dashboard (Home)** | Daily pulse | Current Totem, Vibe Check status, quick links to Vent and Lumi. |
| **Vibe Check** | Quick logging | Interactive mood slider, stressor tags (Academic, Social, Financial, etc.). |
| **Vent Wall** | Peer support feed | Simple stream of anonymous posts, "Support" counter, "Post Leaf" button. |
| **Lumi's Corner** | AI Support | Dedicated chat UI with "Listening" indicators and pre-set grounding prompts. |
| **Support Circles** | Group connection | List of active circles, "Join Anonymously" button. |
| **The Beacon** | Safety | Crisis numbers, Campus location, Professional resource links. |
| **Reflection (Profile)** | Personal growth | Mood history charts (last 7 days), saved grounding techniques. |

---

## 4. Product Experience (UX)

### Navigation Model
*   **Bottom Tab Bar**: Home, Vent Wall, Lumi (AI), Circles, Reflection.
*   **Gesture-Based**: Swipe between "Check-in" and "Dashboard".

### Interaction Patterns
*   **Soft Feedback**: Using `motion` (Framer Motion) for gentle fades and blooms instead of harsh pops.
*   **Privacy-First Posting**: Every post has a self-destruct option (24h/7d).
*   **AI Guardrails**: If Lumi detects crisis keywords, the "Beacon" (Emergency) button glows and is pinned to the chat.

### Retention Loop
1.  **Trigger**: External (stress event) or Internal (habit).
2.  **Action**: 3-second Vibe Check.
3.  **Variable Reward**: Supportive "Echoes" on a vent or a comforting insight from Lumi.
4.  **Investment**: Accumulated mood history and personalized wellness suggestions.

---

## 5. Design & Content Style
*   **Visual Recipe**: "Warm Organic" + "Minimal Utility".
*   **Palette**: 
    *   *Base*: Soft Cream (`#FDFCF8`)
    *   *Accent*: Muted Sage (`#8A9A5B`) & Serene Indigo (`#5D3FD3`)
    *   *Text*: Deep Charcoal (`#1A1A1A`)
*   **Typography**: 
    *   *Display*: **Playfair Display** (Serif) for headings to feel human and literary.
    *   *UI*: **Inter** (Sans) for clarity and functionality.
*   **Tone**: Supportive, gentle, empathetic, non-clinical.
    *   *Labels*: Instead of "Submit", use "Release to the world". Instead of "Post", use "Plant a Leaf".

---

## 6. Privacy & Safety by Design
*   **Anonymous-by-Default**: Account persistence via LocalStorage or anonymous Auth tokens.
*   **Data Minimization**: No PII collected. Mood data is processed to provide trends, not sold.
*   **Auto-Moderation**: AI-powered filtering for hate speech and bullying.
*   **Crisis Handoff**: Dedicated "Beacon" screen with human-first resources.
*   **Disclaimer**: Clearly stated that Nook is a support tool, not a medical device.

---

## 7. Roadmap
### MVP (V1)
*   Anonymous Onboarding.
*   Daily Vibe Check.
*   Basic Vent Wall (Post/Support).
*   Lumi (Basic AI Support).
*   Emergency Resources.

### Phase 2
*   Support Circles (Group Chats).
*   Mood Trend Analytics.
*   Grounding Exercise Library.
*   Campus-specific resource integration.

### Expansion
*   Anonymous Peer Matching (1-on-1 support).
*   Daily Mindfulness Prompts.
*   Wearable integration for stress detection.

---

## 8. Implementation Guidance
*   **Frontend**: React (Vite) + Tailwind CSS + Framer Motion.
*   **Backend/DB**: Firestore for posts and mood logs.
*   **AI**: Gemini API (`gemini-3-flash-preview`) for Lumi.
*   **Entities**:
    *   `User`: { totem: string, universityId: string, createdAt: timestamp }
    *   `MoodLog`: { userId: string, score: number, tags: string[], timestamp: timestamp }
    *   `Post`: { userId: string, content: string, supports: number, timestamp: timestamp }
    *   `ChatMessage`: { conversationId: string, role: string, text: string, timestamp: timestamp }
