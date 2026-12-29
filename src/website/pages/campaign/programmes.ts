import { BellRing, Bus, Camera, FileText, Hand, KeyRound, Link2, Mic, Music, Puzzle, Store, Wind, type LucideIcon } from "lucide-react";

export type ProgrammeKey = "ai" | "cyber" | "data";

export interface Programme {
  key: ProgrammeKey;
  /** Campaign URL. Also listed in scripts/snapshot-pages.mjs. */
  path: string;
  /** Slug of the full course page. */
  courseSlug: string;
  shortName: string;
  /** One-line identity, used where the three programmes sit side by side. */
  promise: string;
  degree: string;
  headline: string[];
  support: string;
  cta: string;
  seo: { title: string; description: string; image: string };
  theme: { accent: string; onAccent: string; bright: string; hero: string; particles: [string, string] };
  demo: { title: string; text: string };
  why: { title: string; text: string };
  years: { title: string; text: string; modules: string[] }[];
  poster: [string, string];
  labText: string;
  /** What this programme has beyond the benefits all three share. */
  adds: { title: string; text: string; points: string[] };
  /** Ideas, not past student work. Input and output are made-up examples. */
  projects: { title: string; text: string; icon: LucideIcon; input: string; output: string; /** A module in this programme that teaches it. */ learn: string }[];
  careers: { title: string; roles: string[] }[];
  faq: { title: string; text: string };
}

// Modules and careers come from each course's page in the CMS. Update both together.
export const PROGRAMMES: Record<ProgrammeKey, Programme> = {
  ai: {
    key: "ai",
    path: "/camp/bsc-cs-ai",
    courseSlug: "bsccs-ai",
    shortName: "Artificial Intelligence",
    promise: "Build the intelligence.",
    degree: "B.Sc. (Hons) Computer Science with a Specialism in Artificial Intelligence",
    headline: ["Gen AI.", "Gen you."],
    support: "Don't just use AI. Build it.",
    cta: "Start building your future",
    seo: {
      title: "B.Sc. Computer Science (Artificial Intelligence) in Nepal | LBEF College",
      description: "Gen AI. Gen you. Don't just use AI, build it. Study B.Sc. (Hons) Computer Science with a Specialism in Artificial Intelligence at LBEF College, Kathmandu.",
      image: "/og/camp-ai.jpg",
    },
    theme: { accent: "#315CFF", onAccent: "#FFFFFF", bright: "#9DB2FF", hero: "campaign-hero-ai text-white", particles: ["#FFFFFF", "#C8FF45"] },
    demo: { title: "Train your first AI, right here", text: "Teach a computer to tell the two colours apart. This is a real neural network running in your browser. Tap to add dots and make it work harder." },
    why: { title: "AI is a skill you can learn", text: "Behind every chatbot and photo filter are code, data and maths. You start with the basics in year one, and by year three you are designing and training models of your own." },
    years: [
      { title: "Learn to code", text: "Start with programming, databases and the maths behind computing.", modules: ["Python Programming", "Introduction to Artificial Intelligence", "Mathematical Concepts for Computing", "Introduction to Databases"] },
      { title: "Teach machines", text: "Work with data, use AI methods, then spend 16 weeks on an internship.", modules: ["AI Methods", "Programming for Data Analysis", "Data Structures", "Web Applications"] },
      { title: "Build your own", text: "Go deep on vision, language and deep learning, and finish with your own AI project.", modules: ["Optimization and Deep Learning", "Image Processing, Computer Vision and Pattern Recognition", "Text Analytics and Sentiment Analysis", "Project in Artificial Intelligence"] },
    ],
    poster: ["Don't just use AI.", "Build it."],
    labText: "Train models and test computer vision on real AI hardware.",
    adds: { title: "What the AI programme adds", text: "On top of what every student gets, you can take extra AI engineering training.", points: ["Rocheston RCAI training. To be certified, you need to pass the Rocheston exam.", "Modules in computer vision, language and deep learning.", "A final-year project in artificial intelligence."] },
    projects: [
      { title: "A crop doctor", text: "Photograph a sick leaf and find out what is wrong with it.", icon: Camera, input: "A photo of a spotted tomato leaf", output: "Likely early blight. Remove the marked leaves today.", learn: "Year 3, Image Processing, Computer Vision and Pattern Recognition" },
      { title: "Nepali voice to text", text: "Turn voice notes in Nepali into messages you can search.", icon: Mic, input: "A 20-second voice note in Nepali", output: "“भोलि बिहान १० बजे कलेजमा भेटौँ।”", learn: "Year 3, Optimization and Deep Learning" },
      { title: "A study partner", text: "Give it your class notes and it writes practice questions.", icon: FileText, input: "Six pages of physics notes", output: "Ready for question 1? What does Newton's second law say?", learn: "Year 3, Text Analytics and Sentiment Analysis" },
      { title: "Sign language to speech", text: "Use a phone camera to read hand signs aloud.", icon: Hand, input: "Hand signs in front of a phone camera", output: "“Hello, can you help me find the library?”", learn: "Year 2, AI Methods" },
    ],
    careers: [
      { title: "Build intelligent products", roles: ["AI Engineer", "Machine Learning Engineer", "Robotics Software Engineer"] },
      { title: "Teach machines to see and speak", roles: ["Computer Vision Engineer", "NLP Engineer"] },
      { title: "Discover something new", roles: ["Data Scientist", "AI Research Associate"] },
    ],
    faq: { title: "What is the Rocheston RCAI training?", text: "It is additional AI engineering training offered alongside the degree. To be certified, you need to pass the Rocheston examination. Ask admissions what is included for your intake." },
  },
  cyber: {
    key: "cyber",
    path: "/camp/bsc-cs-cyber-security",
    courseSlug: "bsccs-cs",
    shortName: "Cyber Security",
    promise: "Defend the digital world.",
    degree: "B.Sc. (Hons) Computer Science with a Specialism in Cyber Security",
    headline: ["Think like", "a hacker.", "Build like", "a defender."],
    support: "The digital world needs people who know how to protect it.",
    cta: "Secure your future",
    seo: {
      title: "B.Sc. Computer Science (Cyber Security) in Nepal | LBEF College",
      description: "Think like a hacker. Build like a defender. Study B.Sc. (Hons) Computer Science with a Specialism in Cyber Security at LBEF College, Kathmandu.",
      image: "/og/camp-cyber-security.jpg",
    },
    theme: { accent: "#C8FF45", onAccent: "#080B18", bright: "#C8FF45", hero: "campaign-hero-cyber text-white", particles: ["#C8FF45", "#F5F7FA"] },
    demo: { title: "One computer is infected. Contain it.", text: "Tap a computer to disconnect it from the network. After every move, the attack spreads to one more. How many can you save?" },
    why: { title: "Someone has to stop the attack", text: "Banks, hospitals and the apps on your phone all need protecting. You learn how computers and networks work first, then how they get broken into, and then how to defend them." },
    years: [
      { title: "Know the system", text: "Learn how computers, networks and code work, so you can see where they fail.", modules: ["Introduction to Security and Forensic Technologies", "Introduction to Networking", "Python Programming", "Integrated Computer Systems"] },
      { title: "Find the gaps", text: "Solve capture-the-flag challenges, then spend 16 weeks on an internship.", modules: ["Practical CTF Strategies", "Switching and Routing Essential", "System & Network Administration", "Ethical Hacking and Incident Response (elective)"] },
      { title: "Defend it", text: "Test real defences, use AI to spot intruders and finish with your own security project.", modules: ["Vulnerability Assessment and Penetration Testing", "Deep Learning for Intrusion Detection", "Advanced Software Security", "Project in Cyber Security"] },
    ],
    poster: ["Find the gaps.", "Close them."],
    labText: "Security runs on AI too. Explore how models learn to spot what people miss.",
    adds: { title: "What Cyber Security adds", text: "On top of what every student gets, you practise both sides of security.", points: ["Capture-the-flag challenges in the Practical CTF Strategies module.", "Vulnerability assessment and penetration testing.", "A final-year project in cyber security."] },
    projects: [
      { title: "A scam link checker", text: "Paste a suspicious link and see whether it is safe to open.", icon: Link2, input: "A text saying you won a new phone", output: "Do not open it. The site copies a real shop's name.", learn: "Year 1, Introduction to Security and Forensic Technologies" },
      { title: "A home network monitor", text: "Get an alert when an unknown device joins the Wi-Fi.", icon: BellRing, input: "The list of devices on your Wi-Fi", output: "A new device joined at 2:14 am. Do you know it?", learn: "Year 3, Deep Learning for Intrusion Detection" },
      { title: "A password vault", text: "Store logins so safely that only their owner can open them.", icon: KeyRound, input: "One long passphrase that only you know", output: "42 logins unlocked. 3 of them need a stronger password.", learn: "Year 3, Advanced Software Security" },
      { title: "A hacking challenge", text: "Design capture-the-flag puzzles for your old school to solve.", icon: Puzzle, input: "A web page with one hidden mistake", output: "Flag found. The next level is unlocked.", learn: "Year 2, Practical CTF Strategies" },
    ],
    careers: [
      { title: "Test the defences", roles: ["Ethical Hacker", "Security Consultant"] },
      { title: "Catch the attack", roles: ["Cyber Security Analyst", "SOC Analyst", "Incident Response Specialist"] },
      { title: "Build and investigate", roles: ["Network Security Engineer", "Cloud Security Specialist", "Digital Forensics Specialist"] },
    ],
    faq: { title: "Is ethical hacking legal?", text: "Yes, when you have the owner's permission. Companies hire people to test their systems and report the weaknesses before criminals find them. Working with permission is what makes it ethical." },
  },
  data: {
    key: "data",
    path: "/camp/bsc-cs-data-analytics",
    courseSlug: "bsccs-da",
    shortName: "Data Analytics",
    promise: "Find the meaning.",
    degree: "B.Sc. (Hons) Computer Science with a Specialism in Data Analytics",
    headline: ["Data is", "everywhere.", "Make it mean", "something."],
    support: "Turn information into intelligence. Turn intelligence into impact.",
    cta: "Turn data into your future",
    seo: {
      title: "B.Sc. Computer Science (Data Analytics) in Nepal | LBEF College",
      description: "Data is everywhere. Make it mean something. Study B.Sc. (Hons) Computer Science with a Specialism in Data Analytics at LBEF College, Kathmandu.",
      image: "/og/camp-data-analytics.jpg",
    },
    theme: { accent: "#00E5FF", onAccent: "#080B18", bright: "#00E5FF", hero: "campaign-hero-data text-white", particles: ["#00E5FF", "#FFFFFF"] },
    demo: { title: "Can you see the pattern?", text: "A tea shop wants to know how weather changes sales. Drag the two ends of the line to fit the dots, then compare yours with the computer's." },
    why: { title: "Everyone has data. Few can read it.", text: "Shops, hospitals and football teams all collect numbers. You learn to clean them, question them and draw them clearly, so that people can make better decisions." },
    years: [
      { title: "Collect it", text: "Learn to code, build databases and get comfortable with the maths.", modules: ["Python Programming", "Introduction to Databases", "Mathematical Concepts for Computing", "Introduction to Artificial Intelligence"] },
      { title: "Question it", text: "Use statistics to find what matters, then spend 16 weeks on an internship.", modules: ["Data Mining and Predictive Modelling", "Probability and Statistical Modelling", "Data Management", "Data Structures"] },
      { title: "Predict with it", text: "Work with larger datasets and predictive models, and finish with your own project.", modules: ["Text Analytics and Sentiment Analysis", "Optimization and Deep Learning", "Advanced Database", "User Experience"] },
    ],
    poster: ["Find the story.", "Show the world."],
    labText: "Analyse large datasets and train models that predict what comes next.",
    adds: { title: "What Data Analytics adds", text: "On top of what every student gets, you learn to turn numbers into decisions.", points: ["Data mining and predictive modelling.", "Probability and statistical modelling.", "Text analytics and sentiment analysis."] },
    projects: [
      { title: "A bus arrival predictor", text: "Work out when the next bus will really reach your stop in Kathmandu.", icon: Bus, input: "Your stop, and where the buses are now", output: "Next bus in 9 minutes. Traffic is heavy at Putalisadak.", learn: "Year 2, Data Mining and Predictive Modelling" },
      { title: "An air quality map", text: "Show which streets are safest to walk on, hour by hour.", icon: Wind, input: "Sensor readings from around the city", output: "Take the park route. The air is cleaner there until 5 pm.", learn: "Year 2, Probability and Statistical Modelling" },
      { title: "A dashboard for a local shop", text: "Help the owner see what sells, when, and what to stock next.", icon: Store, input: "Three months of sales receipts", output: "Umbrellas sell out two days before it rains. Order on Monday.", learn: "Year 1, Introduction to Databases" },
      { title: "The anatomy of a hit song", text: "Find out what trending songs in Nepal have in common.", icon: Music, input: "500 trending songs", output: "Most hits reach the chorus within 40 seconds.", learn: "Year 3, Text Analytics and Sentiment Analysis" },
    ],
    careers: [
      { title: "Answer the big questions", roles: ["Data Analyst", "Product Analyst", "Financial Data Analyst"] },
      { title: "Build what data runs on", roles: ["Data Engineer", "Data Scientist"] },
      { title: "Tell the story", roles: ["Data Visualization Specialist", "Business Intelligence Analyst"] },
    ],
    faq: { title: "Do I need to be brilliant at maths?", text: "No. You need at least 50% in mathematics at SEE level. The first year covers the mathematical concepts used in computing before you move on to statistics." },
  },
};

