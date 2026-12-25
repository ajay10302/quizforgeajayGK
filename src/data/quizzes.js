export const quizzes = [
  {
    id: "gk",
    title: "General Knowledge: India & World",
    category: "GK",
    difficulty: "Easy",
    minutes: 5,
    description: "Rivers, heritage landmarks, national literature and planets.",
    questions: [
      {
        id: 1,
        prompt: "Which river is the longest in India?",
        options: ["Yamuna", "Ganga", "Godavari", "Brahmaputra"],
        correctIndex: 1,
        points: 10,
      },
      {
        id: 2,
        prompt: "Who wrote 'Vande Mataram'?",
        options: [
          "Rabindranath Tagore",
          "Bankim Chandra Chatterjee",
          "Sarojini Naidu",
          "Subramania Bharati",
        ],
        correctIndex: 1,
        points: 10,
      },
    ],
  },
  {
    id: "computer",
    title: "Computer Science, Web & Databases",
    category: "Computer",
    difficulty: "Medium",
    minutes: 6,
    description: "HTTP, MongoDB, algorithms and web security.",
    questions: [
      {
        id: 3,
        prompt: "Which HTTP status code means moved permanently?",
        options: ["301", "401", "403", "502"],
        correctIndex: 0,
        points: 10,
      },
      {
        id: 4,
        prompt: "Time complexity of binary search?",
        options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
        correctIndex: 1,
        points: 10,
      },
    ],
  },
  {
    id: "political",
    title: "Indian Polity & Constitution",
    category: "Political",
    difficulty: "Medium",
    minutes: 5,
    description: "Fundamental rights, Parliament and amendments.",
    questions: [
      {
        id: 5,
        prompt: "Which Article guarantees equality before law?",
        options: ["Article 14", "Article 19", "Article 21", "Article 32"],
        correctIndex: 0,
        points: 10,
      },
      {
        id: 6,
        prompt: "Who is the ex-officio Chairman of the Rajya Sabha?",
        options: [
          "President",
          "Prime Minister",
          "Vice President",
          "Lok Sabha Speaker",
        ],
        correctIndex: 2,
        points: 10,
      },
    ],
  },
];
