// ✏️ Edit everything here: all text in the app comes from this file.

export const YOUR_NAME = "Aashutosh";

// Emoji choices on the last screen (the server accepts only these: keep in sync with server/index.js)
export const reactionEmojis = ["😒", "🩵", "😳", "🥲", "🤧"];

// Screen 3: funny "factors" shown one by one while calculating

export const factors = [
  "Checking if you're always this cute... confirmed...",
  "Calculating how often you make someone smile...ohhooo too often, and sabb dinnn 😭",
  "Testing our chemistry... should I be concerned? Huh???",
  "Checking compatibility... ohhhh fkkkkk my calculator is blushing",
  "Asking the universe for a second opinion... it shipped us 🌝",
];

// Screen 4: verdict line under the heading
export const verdict =
  "Verdict: dangerously cute, somehow ended up stealing my attention too";

// Screen 5: the message inside the envelope
export const finalMessage =
  "Ngl, I made this whole thing just for you. Still can't believe a random Your Name question in an exam started all this. Anyway, here's your orange. I would've peeled it for you too, but unfortunately, this website doesn't support physical services yet. 🍊🌷";

// Screen 4: the animated stat bars
// Each stat has a category: "ehhh", "orange", "history" or "crush" (see src/pickStats.js)

export const statLabels = [
  // Ehhh & Ohhh jokes
  {
    category: "ehhh",
    name: "The Ehhh Era",
    caption: "3 business days to get a proper answer 😭",
  },
  {
    category: "ehhh",
    name: "My Patience",
    caption: "professional monk level required 🧘",
  },
  {
    category: "ehhh",
    name: "Question & Ehhh",
    caption: "I ask questions, she releases sound effects 😭",
  },
  {
    category: "ehhh",
    name: "Her Favourite Word",
    caption: "pretty sure it's just 'ehhh' at this point 😭",
  },
  {
    category: "ehhh",
    name: "My Expectations",
    caption: "one day she'll give me a full sentence",
  },
  {
    category: "ehhh",
    name: "Ehhh Addiction",
    caption: "somehow I still want another reply 🫠",
  },
  {
    category: "ehhh",
    name: "Her Communication Style",
    caption: "minimal words, maximum confusion",
  },
  {
    category: "ehhh",
    name: "That 'Ohhh'",
    caption: "another groundbreaking conversation",
  },

  // Her voice & personality (part of the crush category)
  {
    category: "crush",
    name: "Her Voice",
    caption: "annoyingly hard not to adore 🎧",
  },
  {
    category: "crush",
    name: "Voice Effect",
    caption: "one 'ohhh' and I've forgotten my point 🫠",
  },
  {
    category: "crush",
    name: "Tea Time",
    caption: "premium gossip, narrated by her ☕",
  },
  {
    category: "crush",
    name: "Tea Updates",
    caption: "I'd listen to the same tea twice 😂",
  },
  {
    category: "crush",
    name: "My Attention",
    caption: "somehow always has it 👀",
  },
  {
    category: "crush",
    name: "Daily Entertainment",
    caption: "never a boring day with her 😂",
  },

  // Orange obsession 🍊
  {
    category: "orange",
    name: "Orange Obsession",
    caption: "I'm starting to think oranges are my competition 🍊",
  },
  {
    category: "orange",
    name: "Orange Peeling Service",
    caption: "will happily peel them for you, your highness 👑",
  },
  {
    category: "orange",
    name: "Personal Orange Peeler",
    caption: "available 24/7, exclusively for her 🫡",
  },
  {
    category: "orange",
    name: "Orange Delivery",
    caption: "one orange and a little extra affection 💗",
  },
  {
    category: "orange",
    name: "Orange Priority",
    caption: "you get the sweetest slices, obviously 🥹",
  },
  {
    category: "orange",
    name: "Orange Care",
    caption: "I'll even remove those annoying white strings for you 😭",
  },
  {
    category: "orange",
    name: "Orange Sharing",
    caption: "I'd give you the last slice. That's serious. 🫠",
  },
  {
    category: "orange",
    name: "Orange Happiness",
    caption: "if oranges make you happy, I'm buying more",
  },
  {
    category: "orange",
    name: "Peeling Potential",
    caption: "just say the word, I'll bring the oranges 🐰",
  },
  {
    category: "orange",
    name: "Orange Privilege",
    caption: "you don't even have to peel your own anymore 🙄",
  },

  // Your shared history
  {
    category: "history",
    name: "Academic Crime",
    caption: "caught copying my 'Your Name' review 💀",
  },
  {
    category: "history",
    name: "Our Origin Story",
    caption: "one exam, one stolen movie review.",
  },
  {
    category: "history",
    name: "Anime Taste",
    caption: "at least she has excellent taste 🤝",
  },
  {
    category: "history",
    name: "Bunny Girl Energy",
    caption: "senpaiii is in trouble 🐰",
  },

  // The actual crush situation
  {
    category: "crush",
    name: "Special Treatment",
    caption: "calculator made exclusively for her 💗",
  },
  {
    category: "crush",
    name: "My Weakness",
    caption: "she already knows, unfortunately 🤡",
  },
];

// Every other piece of UI text
export const text = {
  pageTitle: "Compatibility Check for Aashutosh",
  title: "Love Compatibility Calculator",
  subtitle: "Scientifically unreliable. Emotionally accurate.",
  start: "Let's calculate",
  yourNameLabel: "Your name",
  myNameLabel: "My name",
  namePlaceholder: "Type your name...",
  lockNote: "dossar ke naam naai, tu apan naam",
  emptyError: "khaali nai chhor na pleaseeee 🥺",
  wrongNameError: "Nahhh, Thats not your name, jhut pakair lelyau na 🙂‍↔️",
  calculate: "Calculate",
  errorPopup:
    "⚠️ ERROR: Too many 'ehhh' detected. Developer has officially lost patience. 😭",
  // {HER_NAME} and {YOUR_NAME} are swapped in automatically
  resultHeading: "{HER_NAME} + {YOUR_NAME} = 167% muheeehee 🙂‍↔️",
  seeMore: "See what the calculator says",
  recalculate: "Ek Choti Aur?",
  // Changes each time she recalculates (the last one repeats)
  hints: [
    "Result won't change. I checked.",
    "Still 100%. Kahalyau😌",
    "Okay, now you're just enjoying it 😏",
  ],
  reactPrompt: "How did that make you feel?",
  notePlaceholder: "Want to say something back? (not optional)",
  send: "Send",
  sending: "Sending...",
  sent: "Delivered!!! I'll pretend I'm not checking.",
  sendFailed: "Couldn't send that one. Try again in a bit 🥲",
  easterEgg: "Okay okay, you're allowed to blush 😌",
};
