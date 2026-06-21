export interface MCQ {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface PracticeQuestion {
  id: string;
  question: string;
  marks: number;
  answer: string;
}

export interface NoteSection {
  title: string;
  content: string;
}

export interface Chapter {
  id: string;
  name: string;
  description: string;
  notes: NoteSection[];
  formulas?: string[];
  summaries?: string[];
  videos: { title: string; duration: string; url: string }[];
  mcqs: MCQ[];
  previousPapers: { year: string; question: string; marks: number }[];
  practiceQuestions: PracticeQuestion[];
}

export interface Subject {
  id: string;
  name: string;
  icon: string; // Lucide icon identifier
  color: string; // Tailwind class name
  borderColor: string;
  bgColor: string;
  textColor: string;
  chapters: Chapter[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  xpReward: number;
  color: string;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  xp: number;
  level: number;
  streak: number;
  avatar: string;
}

export const badgesList: Badge[] = [
  { id: "streak_3", name: "3-Day Fire", description: "Maintain a 3-day study streak", icon: "Flame", xpReward: 150, color: "from-orange-400 to-red-500" },
  { id: "streak_7", name: "Week Warrior", description: "Maintain a 7-day study streak", icon: "Zap", xpReward: 500, color: "from-yellow-400 to-amber-600" },
  { id: "math_wizard", name: "Math Wizard", description: "Score 100% on any Math Quiz", icon: "Calculator", xpReward: 300, color: "from-blue-400 to-indigo-600" },
  { id: "science_star", name: "Science Star", description: "Complete all chapters in Science", icon: "Atom", xpReward: 400, color: "from-green-400 to-emerald-600" },
  { id: "paper_gen", name: "Exam Architect", description: "Generate 5 Question Papers", icon: "FileText", xpReward: 250, color: "from-purple-400 to-pink-600" },
  { id: "pomodoro_master", name: "Focus Master", description: "Complete 4 Pomodoro sessions in a day", icon: "Clock", xpReward: 300, color: "from-teal-400 to-cyan-600" },
];

export const leaderboardData: LeaderboardUser[] = [
  { rank: 1, name: "Aditya Patil", xp: 12450, level: 12, streak: 15, avatar: "🦁" },
  { rank: 2, name: "Sneha Joshi", xp: 10200, level: 10, streak: 21, avatar: "🦊" },
  { rank: 3, name: "Rohan Deshmukh", xp: 9800, level: 9, streak: 8, avatar: "🐼" },
  { rank: 4, name: "Ananya Shinde", xp: 8500, level: 8, streak: 12, avatar: "🐯" },
  { rank: 5, name: "Vedant Sawant", xp: 7200, level: 7, streak: 5, avatar: "🐨" },
  { rank: 6, name: "Prisha Kulkarni", xp: 6800, level: 6, streak: 3, avatar: "🐰" },
];

export const motivationalQuotes = [
  "Believe you can and you're halfway there. - Theodore Roosevelt",
  "Success is the sum of small efforts, repeated day in and day out.",
  "Your focus determines your reality. - Star Wars",
  "The only way to learn mathematics is to do mathematics. - Paul Halmos",
  "Every expert was once a beginner. Keep learning!",
  "Make today your masterpiece. Study smart!",
];

export const subjectsData: Subject[] = [
  {
    id: "math",
    name: "Mathematics",
    icon: "Calculator",
    color: "blue",
    borderColor: "border-blue-300 dark:border-blue-700",
    bgColor: "bg-blue-50 dark:bg-blue-950/20",
    textColor: "text-blue-600 dark:text-blue-400",
    chapters: [
      {
        id: "linear-equations",
        name: "Linear Equations in Two Variables",
        description: "Solving systems of linear equations using graphing, substitution, Cramer's rule, and elimination methods.",
        notes: [
          { title: "Standard Form", content: "A linear equation in two variables is represented in the standard form ax + by + c = 0, where a, b, and c are real numbers, and a and b are not zero simultaneously." },
          { title: "Cramer's Rule", content: "Used to solve linear equations using determinants. Formula: x = Dx / D, y = Dy / D, where D is the determinant of coefficients and D ≠ 0." }
        ],
        formulas: [
          "Standard Form: ax + by + c = 0",
          "Determinant D = | a1 b1 | / | a2 b2 | = a1*b2 - a2*b1",
          "Cramer's Rule: x = Dx / D, y = Dy / D"
        ],
        videos: [
          { title: "Introduction to Linear Equations", duration: "12:45", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
          { title: "How to solve using Cramer's Rule", duration: "15:20", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
        ],
        mcqs: [
          {
            id: "math-m1",
            question: "What is the standard form of a linear equation in two variables?",
            options: ["ax^2 + bx + c = 0", "ax + by + c = 0", "y = mx", "ax + b = 0"],
            answerIndex: 1,
            explanation: "The standard form has both variables x and y with a degree of 1, represented as ax + by + c = 0."
          },
          {
            id: "math-m2",
            question: "For equations 3x + 5y = 9 and 5x + 3y = 7, what is the value of x + y?",
            options: ["2", "3", "4", "5"],
            answerIndex: 0,
            explanation: "Add both equations: (3x+5x) + (5y+3y) = 9+7 => 8x + 8y = 16 => x + y = 2."
          }
        ],
        previousPapers: [
          { year: "March 2024", question: "Solve the following simultaneous equations: 3x + y = 5; 2x + 3y = 1.", marks: 3 },
          { year: "July 2023", question: "Find the value of determinant D for: 2x - 3y = 8; 3x + y = 1.", marks: 2 }
        ],
        practiceQuestions: [
          { id: "math-p1", question: "Solve by graphical method: x + y = 6; x - y = 4.", marks: 4, answer: "Plot lines on graph. Intersection point is (5, 1). Therefore, x = 5, y = 1." }
        ]
      },
      {
        id: "quadratic-equations",
        name: "Quadratic Equations",
        description: "Solving equations of degree 2 using factorization, formula method, and completing square.",
        notes: [
          { title: "Standard Form", content: "An equation of the form ax^2 + bx + c = 0, where a ≠ 0 and a, b, c are real coefficients." },
          { title: "Nature of Roots", content: "Determined by Discriminant Δ = b^2 - 4ac. If Δ > 0, roots are real & unequal; if Δ = 0, roots are real & equal; if Δ < 0, roots are not real." }
        ],
        formulas: [
          "Standard Form: ax^2 + bx + c = 0",
          "Discriminant Δ = b^2 - 4ac",
          "Quadratic Formula: x = (-b ± √(b^2 - 4ac)) / 2a"
        ],
        videos: [
          { title: "Quadratic Formula derivation and usage", duration: "18:10", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
        ],
        mcqs: [
          {
            id: "math-q1",
            question: "If roots of a quadratic equation are real and equal, the discriminant is...",
            options: ["Greater than 0", "Less than 0", "Equal to 0", "Undefined"],
            answerIndex: 2,
            explanation: "For equal roots, the term under the square root in the formula (b^2 - 4ac) must be zero."
          }
        ],
        previousPapers: [
          { year: "March 2023", question: "Solve using quadratic formula: x^2 + 6x + 5 = 0.", marks: 3 }
        ],
        practiceQuestions: [
          { id: "math-qp1", question: "Solve by factorization: 2x^2 - 5x + 3 = 0.", marks: 3, answer: "Split the middle term: 2x^2 - 2x - 3x + 3 = 0 => 2x(x - 1) - 3(x - 1) = 0 => (2x - 3)(x - 1) = 0. Roots are x = 1.5, x = 1." }
        ]
      }
    ]
  },
  {
    id: "science",
    name: "Science & Technology",
    icon: "Atom",
    color: "green",
    borderColor: "border-green-300 dark:border-green-700",
    bgColor: "bg-green-50 dark:bg-green-950/20",
    textColor: "text-green-600 dark:text-green-400",
    chapters: [
      {
        id: "gravitation",
        name: "Gravitation",
        description: "Study of Kepler's laws, Newton's universal law of gravitation, escape velocity, and free fall.",
        notes: [
          { title: "Newton's Law of Gravitation", content: "Every object in the universe attracts every other object with a force that is directly proportional to the product of their masses and inversely proportional to the square of the distance between their centers. F = G*(m1*m2)/d^2." },
          { title: "Escape Velocity", content: "The minimum speed required for a body to escape from the gravitational influence of a massive body. For Earth, it is approximately 11.2 km/s." }
        ],
        formulas: [
          "Gravitational Force F = G * (m1 * m2) / r^2",
          "Universal Gravitational Constant G = 6.673 x 10^-11 N m^2/kg^2",
          "Acceleration due to gravity g = G * M / R^2",
          "Escape Velocity Vesc = √(2 * G * M / R)"
        ],
        videos: [
          { title: "Understanding Kepler's Three Laws", duration: "10:50", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
        ],
        mcqs: [
          {
            id: "sci-g1",
            question: "What is the value of acceleration due to gravity (g) on Earth's surface?",
            options: ["9.8 m/s^2", "6.67 x 10^-11 m/s^2", "11.2 km/s", "8.9 m/s^2"],
            answerIndex: 0,
            explanation: "The value of g is approximately 9.8 m/s^2 on the surface of the earth."
          }
        ],
        previousPapers: [
          { year: "March 2024", question: "State Newton's Universal Law of Gravitation and write its formula.", marks: 3 }
        ],
        practiceQuestions: [
          { id: "sci-gp1", question: "Explain the difference between mass and weight.", marks: 3, answer: "Mass is the amount of matter in an object and is constant everywhere. Weight is the gravitational force acting on it, W = m*g, and varies with location." }
        ]
      }
    ]
  },
  {
    id: "english",
    name: "English (HL/LL)",
    icon: "BookOpen",
    color: "purple",
    borderColor: "border-purple-300 dark:border-purple-700",
    bgColor: "bg-purple-50 dark:bg-purple-950/20",
    textColor: "text-purple-600 dark:text-purple-400",
    chapters: [
      {
        id: "teenager-prayer",
        name: "A Teenager's Prayer",
        description: "Poetry analysis, figures of speech, appreciation, and grammar exercises.",
        notes: [
          { title: "Theme", content: "The teenager prays to God for guidance, clean choices, and positivity through life's challenging stages." }
        ],
        videos: [
          { title: "Line by line poem analysis", duration: "14:10", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
        ],
        mcqs: [
          {
            id: "eng-t1",
            question: "Who is the poet of 'A Teenager's Prayer'?",
            options: ["J. Morrison", "J. Reeves", "J. Smith", "J. Davies"],
            answerIndex: 1,
            explanation: "The poem 'A Teenager's Prayer' is written by J. Reeves."
          }
        ],
        previousPapers: [
          { year: "March 2024", question: "Write a poetic appreciation of the poem 'A Teenager's Prayer'.", marks: 5 }
        ],
        practiceQuestions: [
          { id: "eng-tp1", question: "What is the rhyme scheme of the poem?", marks: 2, answer: "The rhyme scheme of the poem is aabb." }
        ]
      }
    ]
  },
  {
    id: "marathi",
    name: "Marathi (SL)",
    icon: "Languages",
    color: "orange",
    borderColor: "border-orange-300 dark:border-orange-700",
    bgColor: "bg-orange-50 dark:bg-orange-950/20",
    textColor: "text-orange-600 dark:text-orange-400",
    chapters: [
      {
        id: "tula-shikvin-aplech",
        name: "तू बुद्धि दे (Tu Buddhi De)",
        description: "कविता - रसग्रहण, शब्दार्थ, आणि जोडशब्द अभ्यास.",
        notes: [
          { title: "कविता उद्देश", content: "कवी ईश्वराकडे सन्मती, विवेक आणि सत्य मार्गावर चालण्याची शक्ती मागत आहेत." }
        ],
        videos: [{ title: "तू बुद्धि दे भावार्थ", duration: "11:20", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" }],
        mcqs: [
          {
            id: "mar-m1",
            question: "कवी ईश्वराकडे काय मागत आहेत?",
            options: ["बुद्धी आणि विवेक", "संपत्ती", "कीर्ती", "सामर्थ्य"],
            answerIndex: 0,
            explanation: "कवितेमध्ये कवीने बुद्धी (विवेक) आणि सत्याची कास धरण्याची प्रार्थना केली आहे."
          }
        ],
        previousPapers: [
          { year: "March 2023", question: "'तू बुद्धि दे' कवितेचे मध्यवर्ती सूत्र स्पष्ट करा.", marks: 4 }
        ],
        practiceQuestions: [
          { id: "mar-p1", question: "कवितेतील कठीण शब्दांचे अर्थ सांगा.", marks: 2, answer: "बुद्धि = विवेक/ज्ञान; सत्य = खरेपण." }
        ]
      }
    ]
  },
  {
    id: "hindi",
    name: "Hindi (Composite/Entire)",
    icon: "MessageCircle",
    color: "pink",
    borderColor: "border-pink-300 dark:border-pink-700",
    bgColor: "bg-pink-50 dark:bg-pink-950/20",
    textColor: "text-pink-600 dark:text-pink-400",
    chapters: [
      {
        id: "bharat-mahima",
        name: "भारत महिमा (Bharat Mahima)",
        description: "कविता का सरल अर्थ, रसस्वादन, और व्याकरण.",
        notes: [
          { title: "कविता का सारांश", content: "जयशंकर प्रसाद जी द्वारा रचित इस कविता में भारत के गौरवशाली अतीत, ज्ञान और सांस्कृतिक समृद्धि का वर्णन किया गया है।" }
        ],
        videos: [{ title: "भारत महिमा भावार्थ", duration: "16:45", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" }],
        mcqs: [
          {
            id: "hin-h1",
            question: "'भारत महिमा' कविता के रचयिता कौन हैं?",
            options: ["जयशंकर प्रसाद", "कबीर", "तुलसीदास", "महादेवी वर्मा"],
            answerIndex: 0,
            explanation: "इस कविता के लेखक राष्ट्रप्रेमी कवि जयशंकर प्रसाद जी हैं।"
          }
        ],
        previousPapers: [
          { year: "July 2023", question: "भारत महिमा कविता के आधार पर हमारे देश की विशेषताएँ लिखिए।", marks: 4 }
        ],
        practiceQuestions: [
          { id: "hin-p1", question: "'जगे हम, लगे जगाने विश्व' पंक्ति का आशय स्पष्ट कीजिए।", marks: 3, answer: "भारत सबसे पहले ज्ञान से आलोकित हुआ (हम जगे) और फिर हमने पूरे विश्व में ज्ञान का प्रचार-प्रसार किया (विश्व को जगाया)।" }
        ]
      }
    ]
  },
  {
    id: "history",
    name: "History",
    icon: "History",
    color: "red",
    borderColor: "border-red-300 dark:border-red-700",
    bgColor: "bg-red-50 dark:bg-red-950/20",
    textColor: "text-red-600 dark:text-red-400",
    chapters: [
      {
        id: "historiography-west",
        name: "Historiography: Development in the West",
        description: "Western traditions of historiography, notable scholars (René Descartes, Voltaire, Leopold von Ranke, Karl Marx).",
        notes: [
          { title: "Annales School", content: "A new school of historiography arose in France at the onset of the 20th century. It gave a new direction to history writing, prioritizing local climate, agriculture, trade, and technology over just political dynasties." },
          { title: "Karl Marx", content: "He stated that history is not about abstract ideas; it is about relationships among living people. His work 'Das Kapital' is fundamental in historical analysis." }
        ],
        videos: [{ title: "Scholars of Western Historiography", duration: "14:50", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" }],
        mcqs: [
          {
            id: "his-h1",
            question: "Who is considered the founder of modern historiography?",
            options: ["Voltaire", "Rene Descartes", "Karl Marx", "Michel Foucault"],
            answerIndex: 0,
            explanation: "Voltaire is considered the founder of modern historiography because he recognized that trade, culture, and agriculture are essential aspects of writing history."
          }
        ],
        previousPapers: [
          { year: "March 2024", question: "Explain Karl Marx's Class Theory.", marks: 3 }
        ],
        practiceQuestions: [
          { id: "his-p1", question: "Explain the characteristic features of modern historiography.", marks: 4, answer: "1. Based on scientific principles starting with relevant questions. 2. Questions are anthropocentric. 3. Answers are supported by reliable evidence. 4. Portrays humanity's journey with help of past deeds." }
        ]
      }
    ]
  },
  {
    id: "geography",
    name: "Geography",
    icon: "Globe",
    color: "teal",
    borderColor: "border-teal-300 dark:border-teal-700",
    bgColor: "bg-teal-50 dark:bg-teal-950/20",
    textColor: "text-teal-600 dark:text-teal-400",
    chapters: [
      {
        id: "brazil-india",
        name: "Field Visit & Physiography",
        description: "Comparing physiography, drainage, climate, and maps of India and Brazil.",
        notes: [
          { title: "India Highlands", content: "Divided into Himalayas, North Indian Plains, Peninsula, Coastal Plains, and Islands." },
          { title: "Brazil Highlands", content: "Divided into Guiana Highlands, Brazilian Highlands, and the vast Amazon basin." }
        ],
        videos: [{ title: "India vs Brazil Geography comparison", duration: "19:30", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" }],
        mcqs: [
          {
            id: "geo-g1",
            question: "Which parallel of latitude passes through the middle of India?",
            options: ["Equator", "Tropic of Cancer", "Tropic of Capricorn", "Prime Meridian"],
            answerIndex: 1,
            explanation: "The Tropic of Cancer (23.5 degrees N) passes through the middle of India, dividing it into sub-tropical and tropical regions."
          }
        ],
        previousPapers: [
          { year: "March 2024", question: "Compare the climates of India and Brazil.", marks: 4 }
        ],
        practiceQuestions: [
          { id: "geo-p1", question: "Write a short note on the Amazon river basin.", marks: 3, answer: "The Amazon basin is situated in the northern part of Brazil, characterized by dense tropical rainforests, extremely heavy rainfall, and high annual discharge." }
        ]
      }
    ]
  },
  {
    id: "civics",
    name: "Political Science / Civics",
    icon: "ShieldAlert",
    color: "amber",
    borderColor: "border-amber-300 dark:border-amber-700",
    bgColor: "bg-amber-50 dark:bg-amber-950/20",
    textColor: "text-amber-600 dark:text-amber-400",
    chapters: [
      {
        id: "working-constitution",
        name: "Working of the Constitution",
        description: "Democracy, social justice, equality, and the role of the judiciary.",
        notes: [
          { title: "Right to Information (RTI)", content: "Enacted in 2005 to ensure transparency and accountability in governance, establishing communication between government and citizens." }
        ],
        videos: [{ title: "Key Features of Indian Constitution", duration: "13:20", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" }],
        mcqs: [
          {
            id: "civ-c1",
            question: "In which year did the Right to Information (RTI) come into force in India?",
            options: ["2001", "2005", "2010", "1998"],
            answerIndex: 1,
            explanation: "RTI was passed in 2005 to empower citizens, promote transparency and contain corruption."
          }
        ],
        previousPapers: [
          { year: "July 2023", question: "Explain the concept of 'Social Justice and Equality' in the constitution.", marks: 3 }
        ],
        practiceQuestions: [
          { id: "civ-p1", question: "What is the role of the judiciary in maintaining democracy?", marks: 3, answer: "The judiciary protects the basic framework of the constitution, interprets laws, ensures social justice, and shields citizens' fundamental rights from violations." }
        ]
      }
    ]
  }
];
