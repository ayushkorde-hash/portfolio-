export const profile = {
  name: "Ayush Korde",
  role: "Software Engineer · Full-Stack Developer · AI Engineer",
  education: "Information Technology Engineering · PVGCOE Nashik · SPPU",
  college: "Pune Vidyarthi Griha’s College of Engineering & S. S. Dhamankar Institute of Management, Nashik (SPPU)",
  collegeEmail: "ayush.korde_it@pvgcoenashik.org",
  phone: "+91 9405635470",
  location: "Ozar · Nashik District · Maharashtra, India",
  graduation: "2028",
  github: "https://github.com/Ayush-170906",
  githubAlt: "https://github.com/ayushkorde-hash",
  linkedin: "https://www.linkedin.com/in/ayush-korde-804b2a329",
  email: "ayushkorde17@gmail.com",
  portfolio: "https://portfolio-eight-nu-k6z9i11jaj.vercel.app/",
};

export const socialLinks = [
  { label: "LinkedIn", href: profile.linkedin, handle: "ayush-korde-804b2a329" },
  { label: "GitHub · Primary", href: profile.github, handle: "Ayush-170906" },
  { label: "GitHub · Additional", href: profile.githubAlt, handle: "ayushkorde-hash" },
  { label: "X", href: "https://x.com/AyushKorde1709", handle: "@AyushKorde1709" },
  { label: "Instagram", href: "https://www.instagram.com/_ayushhh.17_", handle: "@_ayushhh.17_" },
  { label: "Kaggle", href: "https://www.kaggle.com/ayushkorde", handle: "ayushkorde" },
  { label: "Google Skills", href: "https://www.skills.google/public_profiles/bd15b36f-0054-4df0-9029-20b3bdd02e54", handle: "Public profile" },
  { label: "AWS Builder", href: "https://builder.aws.com/community/@aayush1709", handle: "@aayush1709" },
  { label: "Portfolio", href: profile.portfolio, handle: "portfolio-eight-nu-k6z9i11jaj.vercel.app" },
];

export const projects = [
  { name: "Kumbh Setu", kind: "Civic technology · Kumbathon S.P.R.I.N.T. 2026", category: "Product", summary: "A field-to-control-room platform for coordination and response during mass gatherings.", detail: "Designed around the operational gap between on-ground signals and centralized response. Sarvam AI integration is part of the project brief.", tags: ["Mass gathering response", "Control-room coordination", "Sarvam AI"], mark: "KS", tone: "blue", liveUrl: "", repoUrl: "", image: "https://upload.wikimedia.org/wikipedia/commons/8/8d/B2M_-_AI_x_Robotics_Handshake.png", imageAlt: "Robotic and digital hands meeting in a handshake; conceptual collaboration artwork.", credit: "Artwork by Radosław Buk · CC0 · Wikimedia Commons", creditUrl: "https://commons.wikimedia.org/wiki/File:B2M_-_AI_x_Robotics_Handshake.png" },
  { name: "Jan Arogya Nexus", kind: "Healthcare coordination", category: "Product", summary: "A consent-first platform concept for coordinating care across healthcare participants.", detail: "A multi-tenant architecture built with React, Vite, TypeScript and Tailwind, with consent and access boundaries at its core.", tags: ["React", "Vite", "TypeScript", "Tailwind", "Multi-tenant"], mark: "JN", tone: "silver", liveUrl: "", repoUrl: "", image: "/images/digital-figure.jpg", imageAlt: "Abstract digital human artwork used as conceptual imagery." },
  { name: "TicketWala / FlashLock", kind: "Concurrency · Inventory systems", category: "Systems", summary: "A flash-reservation engine designed to protect seat inventory under contention.", detail: "Redis and Lua based locking keeps reservation decisions atomic; concurrency testing explores behavior under competing requests.", tags: ["Redis", "Lua", "Inventory locking", "Concurrency testing"], mark: "FL", tone: "amber", liveUrl: "", repoUrl: "" },
  { name: "Mindease", kind: "AI · Mental wellness", category: "AI", summary: "An AI-powered mental wellness project exploring supportive digital experiences.", detail: "A project exploring how AI can support mental wellness. Further product and outcome details can be added as the project evolves.", tags: ["AI", "Mental wellness"], mark: "Me", tone: "rose", liveUrl: "", repoUrl: "", image: "/images/luminous-form.jpg", imageAlt: "Luminous abstract human silhouette, used as mood-setting artwork." },
  { name: "StudyGenie", kind: "AI · Learning", category: "AI", summary: "A learning assistant concept using retrieval-augmented generation.", detail: "A concept for grounding learning support in retrieved study material with a retrieval-augmented generation workflow.", tags: ["RAG", "AI", "Learning"], mark: "SG", tone: "violet", liveUrl: "", repoUrl: "", image: "/images/developer-wireframe.jpg", imageAlt: "Wireframe illustration of a developer working at a laptop." },
  { name: "LUNA-AI", kind: "Bharatiya Antariksh Hackathon · 2026", category: "Research / ML", summary: "Machine-learning pipeline for lunar south-polar water-ice detection using Chandrayaan-2 data.", detail: "Built a remote-sensing workflow to identify candidate water-ice signatures near the lunar south pole.", tags: ["Python", "Machine Learning", "Remote Sensing"], mark: "LA", tone: "silver", liveUrl: "", repoUrl: "" },
  { name: "BankGuard-RL", kind: "Meta × PyTorch × Scaler OpenEnv Hackathon", category: "AI / RL", summary: "A reinforcement-learning simulation for automated bank-fraud investigation workflows.", detail: "Cleared both qualifying phases and deployed the project on Hugging Face Spaces.", tags: ["Python", "Reinforcement Learning", "FastAPI", "Hugging Face"], mark: "BG", tone: "amber", liveUrl: "", repoUrl: "https://github.com/ayushkorde-hash/bankguard-rl" },
  { name: "SequenceSense AI", kind: "PSBs Hackathon · 2026", category: "AI / Detection", summary: "Early-warning system for privileged-user fraud, led by a 3-person team.", detail: "Achieved 89% simulated precision on a 10,000-transaction synthetic dataset.", tags: ["Python", "Machine Learning", "Data Analysis"], mark: "SS", tone: "rose", liveUrl: "", repoUrl: "" },
  { name: "KarnaForecast", kind: "PanIIT AI for Bharat · 2026", category: "AI / Forecasting", summary: "Renewable-energy generation forecasting for solar and wind grid planning.", detail: "Applied a Temporal Fusion Transformer to forecast energy generation patterns.", tags: ["Python", "Temporal Fusion Transformer", "Forecasting"], mark: "KF", tone: "violet", liveUrl: "", repoUrl: "https://github.com/ayushkorde-hash/Ai-for-Bharat" },
  { name: "Loopin City", kind: "Community events platform", category: "Product · Community", summary: "A community-driven platform concept for finding local tech events, meetups and opportunities.", detail: "Explores event discovery for attendees, organizers and local venue partners.", tags: ["Community", "Events", "Discovery"], mark: "LC", tone: "blue", liveUrl: "", repoUrl: "https://github.com/ayushkorde-hash/loopin-city" },
];

export const experience = [
  { title: "LevelUp Solutions", role: "Software Development Intern", period: "July 2026–Present", note: "Develop and maintain production LMS features using React, TypeScript, Supabase and TanStack Query; contribute frontend components and backend data integration in an Agile team." },
  { title: "Mindrift", role: "Python Developer & Automation Engineer", period: "December 2024–Present", note: "Built 12+ Python and Apify scraping/automation pipelines processing 15,000+ records per daily run; reduced manual data processing from four hours to under 45 minutes and reached 97% validation accuracy." },
  { title: "Self-employed", role: "Freelance Python Developer · Automation & Web Scraping", period: "June 2023–Present", note: "Delivered 10+ scripts for e-commerce, real estate and business-directory clients; extracted 500–50,000 records and achieved a 95%+ request success rate with proxy rotation and rate limiting." },
  { title: "Deloitte Australia · Forage", role: "Technology Consulting Virtual Intern", period: "August–October 2023", note: "Analyzed technology requirements across four simulated client engagements and delivered structured solution recommendations." },
  { title: "Tata iQ / Geldium · Forage", role: "Data Analysis Virtual Intern", period: "2023", note: "Analyzed 50,000+ financial customer records using Python, Pandas and Matplotlib; identified six high-risk behavioral clusters." },
];

export const communities = ["Google Student Ambassador", "GDG PVGCOE · Community Lead", "CodePVG · Data Manager", "E-Cell · Event Head", "Zenith Association · Leadership"];
export const recognitions = [
  { title: "District- and Zonal-Level Winner · Avishkar Research Convention", state: "Winner" },
  { title: "Smart India Hackathon internal round", state: "1st place · AI railway-traffic-controller co-pilot" },
  { title: "PVGHACKHUB National Hackathon", state: "1st place · 24-hour blockchain build" },
  { title: "upXgen Hackathon 2026", state: "1st runner-up · AI predictive maintenance" },
  { title: "Godavari Tech Challenge 2026", state: "Grand Finale appreciation award" },
  { title: "GDG Community Impact Award", state: "Award · Most References recognition" },
  { title: "Aspire Leaders Program", state: "Cohort 2 selectee" },
  { title: "College-level research paper", state: "Published" },
];
export const skillGroups = [
  { name: "Programming", items: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "C", "Bash"] },
  { name: "Web & backend", items: ["React", "Next.js", "Node.js", "FastAPI", "REST APIs", "Supabase", "TanStack Query", "Tailwind CSS"] },
  { name: "AI, ML & data", items: ["Generative AI", "LLMs", "RAG", "LangChain", "Reinforcement Learning", "scikit-learn", "Pandas", "NumPy", "Matplotlib", "Random Forest", "Temporal Fusion Transformer"] },
  { name: "Data, databases & APIs", items: ["PostgreSQL", "Supabase", "Redis", "REST APIs", "ETL pipelines", "Data validation", "Exploratory data analysis", "Web scraping", "Proxy rotation", "Rate limiting"] },
  { name: "Tools & foundations", items: ["Git", "GitHub", "Linux", "WSL2", "Jupyter Notebook", "Postman", "Vercel", "Hugging Face", "Apify", "Docker (basic)", "Data structures & algorithms", "Object-oriented programming", "DBMS", "Agile / Scrum", "SDLC", "Problem solving"] },
];

export const skillIconSlugs: Record<string, string> = {
  Python: "python", Java: "openjdk", JavaScript: "javascript", TypeScript: "typescript", SQL: "postgresql", C: "c", Bash: "gnubash",
  React: "react", "Next.js": "nextdotjs", "Node.js": "nodedotjs", FastAPI: "fastapi", "REST APIs": "fastapi", Supabase: "supabase", "TanStack Query": "reactquery", "Tailwind CSS": "tailwindcss",
  RAG: "langchain", LangChain: "langchain", "Reinforcement Learning": "pytorch", "scikit-learn": "scikitlearn", Pandas: "pandas", NumPy: "numpy", Matplotlib: "plotly", "Random Forest": "scikitlearn", "Temporal Fusion Transformer": "pytorch",
  PostgreSQL: "postgresql", Redis: "redis", Git: "git", GitHub: "github", Linux: "linux", WSL2: "linux", "Jupyter Notebook": "jupyter", Postman: "postman", Vercel: "vercel", "Hugging Face": "huggingface", "Docker (basic)": "docker",
};

export const certifications = [
  "Google AI Essentials and Google Prompting Essentials Specializations",
  "Microsoft Applied Skills: Streamline Business Workflows with AI Chat",
  "Microsoft AI Skills Fest 2026",
  "Google Cloud Skill Badges: Document AI and BigQuery ML",
  "Forage: Tata iQ / Geldium EDA & Risk Profiling; Deloitte Australia Technology Consulting",
  "IBM Cognitive Class: Python for Data Science (90%)",
];
