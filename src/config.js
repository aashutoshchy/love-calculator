// ✏️ Edit everything here: all text in the app comes from this file.

export const YOUR_NAME = "Aashutosh";

// Emoji choices on the last screen (the server accepts only these: keep in sync with server/index.js)
export const reactionEmojis = ["😊", "🥰", "😳", "🙈", "😏"];

// Screen 3: funny "factors" shown one by one while calculating
export const factors = [
  "Analyzing {HER_NAME}'s chiya/coffee taste... aligned ☕",
  "Measuring {HER_NAME}'s smile damage... critical 😵",
  "Comparing humor levels... dangerously compatible 😂",
  "Checking vibe frequency... perfect match 🎶",
  "Detecting suspicious amounts of chemistry... 🧪",
];

// Screen 4: verdict line under the heading
export const verdict =
  "Verdict: highly recommended. Side effects include smiling at your phone.";

// Screen 5: the message inside the envelope
export const finalMessage =
  "I could have made a normal website, but you don't strike me as a normal-website kind of person. Hope this made you smile 🌷, Here is Orange for you 🍊";

// Screen 4: the three animated stat bars
export const statLabels = [
  { name: "Vibes", caption: "immaculate ✨" },
  { name: "Banter", caption: "dangerously witty 😂" },
  { name: "Chemistry", caption: "suspiciously high 🧪" },
];

// Every other piece of UI text
export const text = {
  pageTitle: "Compatibility Check for Aashutosh",
  title: "Love Compatibility Calculator",
  subtitle: "Scientifically unreliable. Emotionally accurate.",
  start: "Let's calculate ✨",
  yourNameLabel: "Your name",
  myNameLabel: "My name",
  namePlaceholder: "Type your name...",
  lockNote: "pre-filled, no cheating",
  emptyError: "I need your name for the science 🥺",
  calculate: "Calculate ❤️",
  errorPopup: "⚠️ ERROR: Compatibility too high. System overloaded.",
  // {HER_NAME} and {YOUR_NAME} are swapped in automatically
  resultHeading: "{HER_NAME} + {YOUR_NAME} = 100% 💞",
  seeMore: "See what the calculator says 👀",
  recalculate: "Recalculate 🔄",
  // Changes each time she recalculates (the last one repeats)
  hints: [
    "Result won't change. I checked.",
    "Still 100%. Told you 😌",
    "Okay, now you're just enjoying it 😏",
  ],
  reactPrompt: "How did that make you feel?",
  notePlaceholder: "Want to say something back? (optional)",
  send: "Send it to me 💌",
  sending: "Sending...",
  sent: "Delivered 💌 I'll pretend I'm not checking.",
  sendFailed: "Couldn't send that one. Try again in a bit 🥲",
  easterEgg: "Okay okay, you're allowed to blush 😌",
};
