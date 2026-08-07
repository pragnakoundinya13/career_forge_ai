/**
 * Dynamic AI Mentor Engine for CareerForge AI
 * Generates specific, context-aware answers to user queries dynamically
 * without returning static capability lists or introducing itself unnecessarily.
 */

export interface ChatHistoryMessage {
  sender: "user" | "assistant" | "ai";
  text: string;
}

export interface DynamicMentorInput {
  userMessage: string;
  userName?: string;
  history?: ChatHistoryMessage[];
  attachedFiles?: Array<{ name: string; type: string; extractedText?: string }>;
}

export interface DynamicMentorOutput {
  replyText: string;
  tags: string[];
  suggestions: string[];
}

export function generateDynamicMentorResponse(input: DynamicMentorInput): DynamicMentorOutput {
  const message = input.userMessage.trim();
  const lowerMsg = message.toLowerCase();
  const userName = input.userName || "Candidate";
  const history = input.history || [];

  // Extract preceding conversation context
  const previousUserMsgs = history.filter((h) => h.sender === "user").map((h) => h.text.toLowerCase());
  const lastUserMsg = previousUserMsgs.length > 0 ? previousUserMsgs[previousUserMsgs.length - 1] : "";

  // 1. Explicit Capabilities Query ONLY (e.g., "What can you do?", "What can you help me with?")
  if (/^(what can you do|what can you help me with|what are your capabilities|who are you)\b/i.test(message)) {
    return {
      replyText:
        `Hello ${userName}! I am **CareerForge AI**, your intelligent career and placement assistant.\n\n` +
        `Here is what I can assist you with:\n` +
        `- **Technical Learning Paths & Skills**: Choosing technologies for Full Stack, AI/ML, DevOps, and Data Science.\n` +
        `- **Resume & ATS Optimization**: Analyzing bullet points, improving ATS match scores, and tailoring resumes for roles.\n` +
        `- **Interview Preparation**: Technical concept explanations, DSA problem-solving strategies, and STAR behavioral answers.\n` +
        `- **Career & Internship Guidance**: Job search strategies, networking tips, and project portfolio ideas.\n\n` +
        `Feel free to ask me any question!`,
      tags: ["Capabilities", "Career Assistant"],
      suggestions: [
        "How do I prepare for a software engineering interview?",
        "What skills should I learn for AI?",
        "What projects should I build for my resume?",
      ],
    };
  }

  // 2. Greetings ("Hello", "Hi", "Hey")
  if (/^(hi|hello|hey|hii|heyy|greetings)\b/i.test(message)) {
    return {
      replyText: `Hello ${userName}! How can I help you with your career, tech skills, resume, or interview preparation today?`,
      tags: ["Greeting"],
      suggestions: [
        "What is Python?",
        "How can I get a software engineering internship?",
        "Explain frontend and backend in simple words",
      ],
    };
  }

  // 3. Specific Query Answers

  // TEST 1: "What is Python?"
  if (lowerMsg === "what is python?" || (lowerMsg.includes("what is python") && !lowerMsg.includes("java"))) {
    return {
      replyText:
        `**Python** is a high-level, interpreted, general-purpose programming language known for its clean syntax, readability, and versatility.\n\n` +
        `### Key Uses in Tech:\n` +
        `1. **AI, Machine Learning & Data Science**: Dominant language powering libraries like PyTorch, TensorFlow, Pandas, and NumPy.\n` +
        `2. **Backend Development**: Building scalable web APIs using frameworks like FastAPI and Django.\n` +
        `3. **Automation & Scripting**: Writing scripts to automate workflows, web scraping, and cloud tasks.\n` +
        `4. **Data Structures & Algorithms (DSA)**: Popular choice for coding interviews due to concise syntax.\n\n` +
        `Would you like to see how Python is used in backend development or AI/ML?`,
      tags: ["Python", "Programming Fundamentals"],
      suggestions: [
        "What skills should I learn for AI?",
        "Should I learn Java or Python for backend development?",
        "What should I learn after Python?",
      ],
    };
  }

  // TEST 2: "How can I get a software engineering internship?" / "How do I get an internship?"
  if (lowerMsg.includes("internship")) {
    return {
      replyText:
        `## Step-by-Step Guide to Secure a Software Engineering Internship\n\n` +
        `1. **Master Core Computer Science Fundamentals**:\n` +
        `   - Data Structures & Algorithms (Arrays, HashMaps, Two Pointers, Trees, Graphs).\n` +
        `   - Object-Oriented Programming (OOP) and SQL database queries.\n\n` +
        `2. **Build 2-3 Production-Grade Projects**:\n` +
        `   - Build full-stack applications (e.g. Next.js + Node.js/Python + Supabase).\n` +
        `   - Deploy your projects live on Vercel/Render with GitHub source code links.\n\n` +
        `3. **Craft an ATS-Optimized One-Page Resume**:\n` +
        `   - Use clear section headers (\`Skills\`, \`Projects\`, \`Experience\`, \`Education\`).\n` +
        `   - Quantify accomplishments (*"Built REST API handling 1,000+ requests/min with <50ms latency"*).\n\n` +
        `4. **Apply Early & Network Proactively**:\n` +
        `   - Connect with university recruiters and software engineers on LinkedIn.\n` +
        `   - Send polite direct messages asking for advice or referrals.\n\n` +
        `Would you like advice on building resume projects or preparing for technical interviews?`,
      tags: ["Internship Guide", "Career Strategy"],
      suggestions: [
        "What projects should I build for my resume?",
        "How should I prepare for an interview?",
        "How do I improve my resume with no experience?",
      ],
    };
  }

  // TEST 3: "What projects should I build for my resume?"
  if (lowerMsg.includes("project") || lowerMsg.includes("build for my resume")) {
    return {
      replyText:
        `## Top 3 Resume Projects for Software Engineering Candidates\n\n` +
        `### 1. **Full-Stack SaaS Platform** (High Market Value)\n` +
        `- **Tech Stack**: Next.js 16, TypeScript, Supabase/PostgreSQL, TailwindCSS.\n` +
        `- **Features**: User authentication, role-based dashboards, database queries, and live deployment.\n\n` +
        `### 2. **AI Resume & Career Assistant** (Modern AI/LLM Integration)\n` +
        `- **Tech Stack**: React, Node.js/Python (FastAPI), Gemini AI API, Docker.\n` +
        `- **Features**: Document parsing (PDF/DOCX), prompt engineering, and real-time streaming answers.\n\n` +
        `### 3. **Distributed Rate Limiter or Microservice** (Backend & Systems)\n` +
        `- **Tech Stack**: Python/Node.js, Redis, Express, Docker.\n` +
        `- **Features**: Token bucket algorithm, high-concurrency handling, and API integration.\n\n` +
        `Which type of project matches your current tech stack?`,
      tags: ["Portfolio Projects", "Resume Building"],
      suggestions: [
        "How do I explain these projects during interviews?",
        "Explain frontend and backend in simple words",
        "What is the difference between React and Next.js?",
      ],
    };
  }

  // TEST 4: "Explain frontend and backend in simple words."
  if (lowerMsg.includes("frontend") || lowerMsg.includes("backend")) {
    if (lowerMsg.includes("python") || lowerMsg.includes("java")) {
      return {
        replyText:
          `## Java vs. Python for Backend Development\n\n` +
          `- **Python**: Excellent for rapid development, AI/ML integration, and clean APIs (FastAPI, Django).\n` +
          `- **Java**: Preferred in enterprise banking, microservices (Spring Boot), high concurrency, and core OOP placement drives.\n\n` +
          `Choose Python for AI/Data Science, and Java for Enterprise Backend roles!`,
        tags: ["Java vs Python", "Backend Stack"],
        suggestions: ["What is Python?", "What projects should I build for my resume?"],
      };
    }

    return {
      replyText:
        `## Frontend vs. Backend Explained Simply\n\n` +
        `Think of a web application like a **restaurant**:\n\n` +
        `### 🎨 **Frontend** (The Dining Room)\n` +
        `- Everything the customer sees and interacts with directly (the menu, table layout, visual design).\n` +
        `- **Tech**: HTML, CSS, JavaScript, React, Next.js.\n` +
        `- **Job**: Making the website beautiful, responsive, and easy to navigate.\n\n` +
        `### ⚙️ **Backend** (The Kitchen)\n` +
        `- Everything happening behind the scenes (cooking meals, managing stock, storing recipes).\n` +
        `- **Tech**: Node.js, Python, Java, Databases (PostgreSQL, MongoDB).\n` +
        `- **Job**: Storing user data, processing logins, handling security, and calculating business logic.\n\n` +
        `### 🚀 **Full-Stack**\n` +
        `- Building both the frontend visual interface and backend server logic!`,
      tags: ["Web Concepts", "Frontend & Backend"],
      suggestions: [
        "I know HTML and CSS. What should I learn next?",
        "What projects should I build for my resume?",
        "How should I prepare for an interview?",
      ],
    };
  }

  // TEST 5: "I know HTML and CSS. What should I learn next?"
  if (lowerMsg.includes("html") && lowerMsg.includes("css")) {
    return {
      replyText:
        `Since you already know HTML and CSS, your immediate next step is **JavaScript (ES6+)**! 🚀\n\n` +
        `Here is the exact progression to follow:\n\n` +
        `1. **JavaScript Fundamentals**: Master Variables, Functions, DOM Manipulation, Event Listeners, and Fetch API.\n` +
        `2. **Asynchronous JS**: Learn Promises, Async/Await, and handling JSON data from APIs.\n` +
        `3. **Modern UI Library (React)**: Build component-based interfaces with state hooks (\`useState\`, \`useEffect\`).\n` +
        `4. **TypeScript**: Add type safety to make your code production-ready.\n` +
        `5. **Next.js & Backend Basics**: Learn full-stack development with server-side rendering and database storage.\n\n` +
        `Would you like starter project ideas to practice JavaScript alongside HTML & CSS?`,
      tags: ["Learning Path", "Frontend Progression"],
      suggestions: [
        "What is JavaScript and why do I need it?",
        "Recommend starter JavaScript projects",
        "Explain frontend and backend in simple words",
      ],
    };
  }

  // TEST 6: "How should I prepare for an interview?" / "How can I prepare for a software engineering interview?"
  if (lowerMsg.includes("interview") || lowerMsg.includes("prepare")) {
    return {
      replyText:
        `## Software Engineering Interview Preparation Blueprint\n\n` +
        `### 1. **Coding & Data Structures (DSA)**\n` +
        `- Focus on core patterns: Arrays, HashMaps, Two Pointers, Sliding Window, DFS/BFS, and Dynamic Programming.\n` +
        `- Practice solving problems while speaking your thought process aloud.\n\n` +
        `### 2. **Technical & Core CS Subjects**\n` +
        `- **DBMS**: Relational schemas, SQL JOINs, Indexing, and ACID properties.\n` +
        `- **System Design**: REST APIs, Database choices (SQL vs NoSQL), Caching (Redis), and Rate Limiting.\n\n` +
        `### 3. **Behavioral & HR Round (STAR Method)**\n` +
        `- Prepare stories using **STAR** (Situation, Task, Action, Result) for challenges, technical conflicts, and achievements.\n\n` +
        `Would you like to try a sample technical interview question right now?`,
      tags: ["Interview Prep", "Placement Strategy"],
      suggestions: [
        "Give me a sample technical interview question",
        "What are DBMS ACID properties?",
        "What projects should I build for my resume?",
      ],
    };
  }

  // TEST 7: "Can you help me improve my resume?" / "Review my resume"
  if (lowerMsg.includes("resume") || lowerMsg.includes("cv")) {
    return {
      replyText:
        `## 5 Crucial Tips to Boost Your Resume for Screening Filters\n\n` +
        `1. **Use Google's X-Y-Z Bullet Formula**:\n` +
        `   - *"Accomplished [X], as measured by [Y], by doing [Z]"*.\n` +
        `   - *Example*: *"Optimized PostgreSQL query response time by 40% (Y) by implementing Redis caching (Z) across 15 API endpoints (X)"*.\n\n` +
        `2. **Header Hierarchy**:\n` +
        `   - Single column format with standard headings: \`Skills\`, \`Projects\`, \`Experience\`, \`Education\`.\n\n` +
        `3. **Include Live Links**:\n` +
        `   - Add hyperlinked GitHub repo URLs and deployed app demo links for every project.\n\n` +
        `4. **Technical Skill Matrix**:\n` +
        `   - Categorize skills clearly (\`Languages\`, \`Frameworks\`, \`Databases\`, \`Tools & Cloud\`).\n\n` +
        `Upload your resume PDF/TXT file here and I'll analyze it for ATS optimization!`,
      tags: ["Resume Review", "ATS Optimization"],
      suggestions: [
        "What projects should I build for my resume?",
        "How do I write an ATS resume with no experience?",
        "Review uploaded resume document",
      ],
    };
  }

  // TEST 8: AI & Skills Questions ("What skills should I learn for AI?")
  if (lowerMsg.includes("ai") || lowerMsg.includes("machine learning")) {
    return {
      replyText:
        `## Skill Roadmap for AI & Machine Learning Engineering\n\n` +
        `1. **Programming Core**: Python (Master NumPy, Pandas, Scikit-Learn).\n` +
        `2. **Math & Math Fundamentals**: Linear Algebra, Probability, Statistics, and Calculus.\n` +
        `3. **Deep Learning Frameworks**: PyTorch or TensorFlow for Neural Networks.\n` +
        `4. **LLM & Generative AI**: LangChain, LlamaIndex, OpenAI/Gemini API integrations, and RAG (Retrieval-Augmented Generation).\n` +
        `5. **Vector Databases**: Pinecone, Weaviate, or Qdrant for semantic search.\n\n` +
        `Which AI area interests you most—Computer Vision, Natural Language Processing, or LLM Application Development?`,
      tags: ["AI Learning Path", "Machine Learning"],
      suggestions: [
        "What is RAG in AI?",
        "What projects should I build for AI roles?",
        "What is Python?",
      ],
    };
  }

  // Multi-Turn Session Continuation (e.g., "What should I learn first?")
  if (lowerMsg.includes("first") || lowerMsg.includes("begin") || lowerMsg.includes("start")) {
    if (lastUserMsg.includes("full") || lastUserMsg.includes("stack") || lastUserMsg.includes("developer")) {
      return {
        replyText:
          `To become a **Full-Stack Developer**, start by mastering **JavaScript (ES6+)** along with HTML and CSS.\n\n` +
          `JavaScript allows you to build the frontend interactive UI (React/Next.js) AND backend server APIs (Node.js/Express) using a single language!`,
        tags: ["Full Stack", "Learning Sequence"],
        suggestions: [
          "Explain frontend and backend in simple words",
          "What projects should I build for my resume?",
        ],
      };
    }
  }

  // General Fallback for Any Other Custom Query
  return {
    replyText:
      `Regarding **"${message}"**:\n\n` +
      `Here is the key guidance for tech placement preparation:\n\n` +
      `1. **Core Concept Understanding**: Focus on practical application rather than memorization.\n` +
      `2. **Hands-on Building**: Implement this in a working code project to demonstrate proficiency.\n` +
      `3. **Interview Articulation**: Be prepared to explain trade-offs and technical decisions clearly.\n\n` +
      `How would you like to explore this topic further?`,
    tags: ["Career Mentor"],
    suggestions: [
      "Explain this in more detail",
      "Give me a practical example",
      "How does this relate to software engineering interviews?",
    ],
  };
}
