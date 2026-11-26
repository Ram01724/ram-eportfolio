export const ram = {
  // ── Pangunahing detalye ──────────────────────────────────────────────────
  name: "Ram Kelly Jersen Leliza",
  shortName: "Ram Leliza",
  initials: "rl",
  title: "UI/UX Designer, Front-End Developer, Aspiring AWS Cloud Engineer and AI Engineer",
  resume: "/Ram_Leliza_Resume.pdf",
  email: "ramkellyjersenleliza@gmail.com",
  phone: "0970 727 9249",
  phoneHref: "+639707279249",
  github: "https://github.com/Ram01724",
  githubLabel: "Ram01724",
  linkedin: "https://www.linkedin.com/in/ram-kelly-jersen-leliza-240451452/",            
  linkedinLabel: "Ram Kelly Jersen Leliza", 
  liveProject: "https://tourism-cultural-information-manage.vercel.app/tourist",
  location: "Metro Manila, PH",

  // ── Hero ─────────────────────────────────────────────────────────────────
  hero: {
    kicker: "A short story for recruiters · 3 min read",
    headline: "Hi there. Let me introduce you to",
    headlineAccent: "Ram.",
    lede: "is a UI/UX designer and front-end developer who designs a screen, plans the tables behind it, then spends the rest of the week trying to break it. A Mandaluyong City government department is running software he helped design, test and document. Grab a coffee and scroll. Also Aspiring as AWS Cloud Enginner and AI Engineer still learning and exploring the field of Ai and Cloud Computing",
    stats: [
      { k: "Currently", v: "BSIT · JRU '27" },
      { k: "Based in", v: "Metro Manila, PH" },
      { k: "Shipped", v: "1 live gov't system" },
      { k: "Status", v: "Open for OJT", live: true },
    ],
  },

  // ── Chapter 01 ───────────────────────────────────────────────────────────
  meet: {
    heading: "A designer who",
    headingAccent: "tests his own work.",
    photo: "/ram.jpg",
    bio: [
      "Ram is a BSIT student at Jose Rizal University, graduating in 2027, and an industry-certified IT Specialist in Databases.",
      "He works at the front of a product and at the quality end of it. On his capstone he drew the wireframes and screen layouts, helped plan the MySQL schema behind them, then tested every release on mobile and desktop and checked that admin and tourist accounts could only reach what they were supposed to reach.",
      "What ties that together is a habit of not trusting a thing until he has tried to break it. It is the same instinct in his machine learning work, where he found a chatbot quietly holding two copies of its own index while every answer still looked normal, and an evidence phrase that appeared in two different articles of the same law and would have skewed a whole experiment.",
      "He also writes. He co-wrote and defended the full capstone manuscript, Chapters 1 to 5, in front of the thesis panel and applied their revisions, and he documents his technical work in IEEE format. Right now he is reading into AWS and cloud engineering. Outside class he rides, swims, plays basketball and cooks, and he says riding taught him the same lesson his testing did: you learn a machine by noticing when it sounds wrong, then finding out why.",
    ],
    education: [
      {
        when: "Expected 2027",
        what: "Jose Rizal University",
        note: "BS Information Technology · Mandaluyong City · Web development, database management, systems analysis and design, network security, machine learning",
      },
      { when: "2021 – 2023", what: "Philippine Christian University — Manila", note: "Senior High School" },
      { when: "2018 – 2021", what: "De La Salle University — ALS Program", note: "Junior High School · Alternative Learning System" },
      { when: "2006 – 2012", what: "F. Ma. Guerrero Elementary School", note: "Elementary" },
    ],
  },

  // ── Chapter 02 — ang pangunahing proyekto ───────────────────────────────
  project: {
    name: "Be@Mandaluyong",
    kicker: "Tourism & Cultural Information Management System",
    blurb:
      "A live platform for the Mandaluyong City CCAT Department. Visitors explore tourist and heritage sites, follow a trail and leave feedback; staff run everything from an admin dashboard. Ram joined as the designer and the tester — the person deciding how it should look to a first-time visitor, and the person who had to be satisfied before a release went out.",
    stats: [
      { k: "His role", v: "UI/UX Designer & QA Tester" },
      { k: "Team", v: "CCAT 4SIGHT / TCIMS" },
      { k: "Client", v: "Mandaluyong City CCAT Dept." },
      { k: "Status", v: "Live in production", live: true },
    ],
    did: [
      {
        t: "Designed the screens",
        p: "Wireframes and screen layouts for both the tourist-facing website and the admin side, built around keeping navigation simple for someone arriving for the first time with no one to explain it to them.",
      },
      {
        t: "Planned the database behind them",
        p: "Helped design the MySQL tables and relationships for tourist sites, events, users and feedback, following normalization practice so the same fact is not stored in two places waiting to disagree.",
      },
      {
        t: "Tested every release",
        p: "Checked features on mobile and desktop, reported bugs, and verified admin and tourist access rights before each release — a visitor must never reach a staff screen, and that is not something you confirm by assuming.",
      },
      {
        t: "Wrote it up and defended it",
        p: "Co-wrote the full capstone manuscript, Chapters 1 to 5, defended it in front of the thesis panel, and applied the panel's revisions afterwards.",
      },
    ],
    pills: ["UI/UX", "Wireframing", "HTML5", "CSS3", "Tailwind CSS", "React", "MySQL", "phpMyAdmin", "QA testing", "Technical writing"],
  },

  // ── Chapter 03 — iba pang ginawa ────────────────────────────────────────
  also: {
    heading: "Two machines that had to",
    headingAccent: "prove themselves.",
    groups: [
      {
        name: "Consumer Act RAG chatbot",
        items: [
          {
            t: "A chatbot that answers only from the law",
            p: "Built with a three-member team: a retrieval-augmented chatbot that answers questions about RA 7394, the Consumer Act of the Philippines, strictly from the statute rather than from whatever the model happens to remember.",
          },
          {
            t: "Found the right way to cut the document up",
            p: "Ran chunk-size and overlap experiments to find the splitting setup that gave the most accurate answers. Chunk size mattered far more than overlap — a short provision buried inside a large chunk stops being what the chunk is about, and the correct passage never surfaces.",
          },
          {
            t: "Measured it, then wrote it up",
            p: "Scored the chatbot's answers for accuracy and relevance and documented the method and results in an IEEE-format paper. Shared the work across data preparation, testing and report writing.",
          },
        ],
      },
      {
        name: "Neural network text classifier",
        items: [
          {
            t: "Built in Python and Keras, and benchmarked",
            p: "A text classifier reaching 85.45% validation accuracy and a 0.8921 test F1-score, outperforming a no-code baseline model trained on the same data and the same split.",
          },
          {
            t: "And the row it got wrong",
            p: "One test phrase was sarcastic — every word in it positive, the meaning the opposite. The model read the words and not the meaning, and called it an urgent support request at 79% confidence. That single row taught him more about what these models actually do than the nine it got right.",
          },
        ],
      },
    ],
    pills: ["Python", "Keras", "LangChain", "ChromaDB", "FAISS", "pandas", "IEEE format"],
  },

  // ── Chapter 04 — toolkit ────────────────────────────────────────────────
  toolkit: {
    heading: "From the wireframe",
    headingAccent: "to the bug report.",
    rows: [
      { t: "Design", v: "UI/UX design, wireframing, screen layouts, navigation and first-time-user flow" },
      { t: "Front-end", v: "HTML5, CSS3, Tailwind CSS, React and JavaScript (basic), responsive layout" },
      { t: "Data", v: "Database design, SQL, MySQL, phpMyAdmin, normalization" },
      { t: "Quality", v: "Software testing and QA, cross-device checks, bug reporting, access-rights verification" },
      { t: "Machine learning", v: "Python and Keras (basic), retrieval-augmented generation, model evaluation" },
      { t: "Networking", v: "Basic networking — IP addressing and LAN setup" },
      { t: "Writing", v: "Technical documentation, IEEE-format papers, capstone manuscript, communication and teamwork" },
    ],
  },

  // ── Chapter 05 — certifications ─────────────────────────────────────────
  proof: {
    heading: "Skills backed by",
    headingAccent: "certification.",
    items: [
      { t: "IT Specialist — Databases", by: "Certiport / Pearson VUE", when: "May 2025" },
      { t: "Ignite Philippines — 42-hour Entrepreneurship Course", by: "Wadhwani Foundation · Jose Rizal University", when: "May 2026" },
    ],
  },

  // ── Epilogue ────────────────────────────────────────────────────────────
  epilogue: {
    heading: "That is his story so far.",
    headingAccent: "The next chapter could be with your team.",
    blurb:
      "Ram is open for OJT and ready to work remote or onsite anywhere in Metro Manila. He is looking for an entry-level IT or internship role in design, front-end or quality, with a particular interest in IT for public safety and maritime operations. He can start immediately.",
  },

  // ── Mga pamagat sa pagitan ng kabanata ──────────────────────────────────
  turns: {
    toProject: "Now let me show you the project that says the most about him.",
    toAlso: "But he did not stop at design.",
    toToolkit: "Here is everything he reaches for.",
    toProof: "And he did not just learn these — he got certified.",
    toEnd: "Which brings us to the last page.",
  },
};
