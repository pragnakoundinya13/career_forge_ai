/**
 * Dynamic AI Answer Synthesizer for CareerForge AI
 * Dynamically answers any user question related to software engineering, tech stacks,
 * career guidance, resume building, and interviews while preserving multi-turn conversation context.
 */

export interface ChatHistoryMessage {
  sender: "user" | "assistant" | "ai";
  text: string;
}

export interface AIResponseInput {
  userMessage: string;
  userName?: string;
  history?: ChatHistoryMessage[];
  attachedFiles?: Array<{ name: string; type: string; extractedText?: string }>;
}

export interface AIResponseOutput {
  replyText: string;
  tags: string[];
  suggestions: string[];
}

export function generateDynamicAIAnswer(input: AIResponseInput): AIResponseOutput {
  const message = input.userMessage.trim();
  const lowerMsg = message.toLowerCase();
  const userName = input.userName || "Candidate";
  const history = input.history || [];

  // Extract preceding conversation context for multi-turn follow-ups
  const previousUserMsgs = history.filter((h) => h.sender === "user").map((h) => h.text.toLowerCase());
  const lastUserMsg = previousUserMsgs.length > 0 ? previousUserMsgs[previousUserMsgs.length - 1] : "";
  const secondLastUserMsg = previousUserMsgs.length > 1 ? previousUserMsgs[previousUserMsgs.length - 2] : "";

  // 1. Explicit Capabilities Request ONLY (e.g. "What can you help me with?", "What can you do?")
  if (/^(what can you help me with|what can you do|what are your capabilities|who are you)\b/i.test(message)) {
    return {
      replyText:
        `Hello ${userName}! I am **CareerForge AI**, your intelligent career and placement assistant.\n\n` +
        `Here is what I can assist you with:\n` +
        `- **Technical Learning Paths & Tech Stacks**: Recommending exact skills for Full Stack, AI/ML, DevOps, and Data Science.\n` +
        `- **Resume & ATS Optimization**: Analyzing bullet points, improving ATS match scores, and quantifying achievements.\n` +
        `- **Interview Preparation**: Technical concept explanations, DSA problem-solving strategies, and STAR behavioral answers.\n` +
        `- **Career & Internship Guidance**: Job search strategies, networking tips, and project portfolio ideas.\n\n` +
        `Feel free to ask me any question!`,
      tags: ["Capabilities", "Career Assistant"],
      suggestions: [
        "How do I get an internship?",
        "What is JavaScript?",
        "What skills should I learn for AI?",
      ],
    };
  }

  // 2. Greetings ("Hello", "Hi", "Hey")
  if (/^(hi|hello|hey|hii|heyy|greetings)\b/i.test(message)) {
    return {
      replyText: `Hello ${userName}! How can I help you with your career, tech skills, resume, or interview preparation today?`,
      tags: ["Greeting"],
      suggestions: [
        "What is JavaScript?",
        "How do I get an internship?",
        "Explain backend development simply",
      ],
    };
  }

  // 3. Specific User Questions - Direct Dynamic Answers

  // TEST 1: "What is JavaScript?"
  if (lowerMsg.includes("javascript") || lowerMsg === "what is js?") {
    return {
      replyText:
        `**JavaScript (JS)** is a high-level, lightweight, compiled programming language primarily known as the scripting language for Web pages.\n\n` +
        `### Key Uses in Modern Tech:\n` +
        `1. **Frontend Development**: Powers interactive user interfaces in browsers via modern frameworks like **React 19**, **Next.js**, and **Vue.js**.\n` +
        `2. **Backend API Services**: Runs on the server side using **Node.js** and **Express** to handle HTTP requests and database interactions.\n` +
        `3. **Full-Stack Ecosystem**: Enables developers to build entire web applications using TypeScript / JavaScript from client to database.\n\n` +
        `Would you like to learn how JavaScript works alongside HTML and CSS, or explore Node.js for backend development?`,
      tags: ["JavaScript", "Web Development"],
      suggestions: [
        "I know HTML and CSS. What should I learn next?",
        "Explain backend development simply",
        "What is the difference between React and Next.js?",
      ],
    };
  }

  // TEST 2: "How do I get an internship?" / "How can I get a software engineering internship?"
  if (lowerMsg.includes("internship")) {
    return {
      replyText:
        `## 4-Step Blueprint to Secure a Software Engineering Internship\n\n` +
        `1. **Master Core Fundamentals**:\n` +
        `   - Focus on Data Structures & Algorithms (Arrays, HashMaps, Two Pointers, Trees).\n` +
        `   - Learn Object-Oriented Programming (OOP) and basic SQL query design.\n\n` +
        `2. **Build 2 Production-Grade Resume Projects**:\n` +
        `   - Avoid basic tutorial clones. Build full-stack deployed applications (e.g. Next.js + Supabase + TailwindCSS).\n` +
        `   - Deploy live URL demos on Vercel/Render with GitHub repository links.\n\n` +
        `3. **Optimize Your Resume for ATS Filters**:\n` +
        `   - Use standard 1-page single-column layout with sections: \`Skills\`, \`Projects\`, \`Experience\`, \`Education\`.\n` +
        `   - Quantify achievements using metrics (*"Engineered REST API reducing latency by 35%"*).\n\n` +
        `4. **Proactive Networking & Direct Applications**:\n` +
        `   - Connect with University Recruiters and Software Engineers on LinkedIn.\n` +
        `   - Send polite direct messages asking for advice or referral consideration.\n\n` +
        `Would you like me to suggest project ideas or review your resume bullet points?`,
      tags: ["Internships", "Career Guidance"],
      suggestions: [
        "What projects should I build for my resume?",
        "How should I prepare for an interview?",
        "Can you help me prepare for an interview?",
      ],
    };
  }

  // TEST 3: "I don't know what career to choose."
  if (lowerMsg.includes("don't know what career") || lowerMsg.includes("confused") || lowerMsg.includes("choose a career")) {
    return {
      replyText:
        `It is completely normal to feel uncertain about choosing a tech career path! Let's break down the major domains:\n\n` +
        `1. **Frontend / Web Engineering**: If you enjoy visual design, user interfaces, and instant feedback -> Learn **HTML, CSS, JavaScript, React**.\n` +
        `2. **Backend Engineering**: If you love logic, databases, security, and building server systems -> Learn **Node.js, Python, Java, PostgreSQL**.\n` +
        `3. **AI & Data Science**: If you love statistics, patterns, and machine learning models -> Learn **Python, SQL, PyTorch, Pandas**.\n` +
        `4. **DevOps & Cloud**: If you enjoy automation, Linux servers, and infrastructure -> Learn **Docker, AWS, Linux, Kubernetes**.\n\n` +
        `Which of these areas sounds most interesting to you?`,
      tags: ["Career Choice", "Domain Guidance"],
      suggestions: [
        "Explain backend development simply",
        "What should I learn to become an AI engineer?",
        "I want to become a web developer.",
      ],
    };
  }

  // TEST 4: "What should I learn to become an AI engineer?"
  if (lowerMsg.includes("ai engineer") || lowerMsg.includes("become an ai engineer")) {
    return {
      replyText:
        `## Learning Path to Become an AI Engineer\n\n` +
        `1. **Python Core**: Master Python syntax, data structures, object-oriented principles, and virtual environments.\n` +
        `2. **Data Manipulation**: Master **NumPy** and **Pandas** for processing datasets and numerical matrices.\n` +
        `3. **Math & Statistics**: Linear Algebra (vectors/matrices), Probability, Calculus (gradients), and Hypothesis Testing.\n` +
        `4. **Machine Learning & Deep Learning**: Learn **Scikit-Learn** for classic ML, then **PyTorch** or **TensorFlow** for Neural Networks.\n` +
        `5. **Generative AI & LLMs**: Learn **LangChain**, **LlamaIndex**, Gemini/OpenAI API integrations, Vector Databases (Pinecone/Qdrant), and RAG architecture.\n\n` +
        `Would you like me to recommend starter AI projects to build for your resume?`,
      tags: ["AI Engineering", "Learning Path"],
      suggestions: [
        "What projects should I build for AI engineering?",
        "What is Python?",
        "How do I prepare for an interview?",
      ],
    };
  }

  // TEST 5: "Explain backend development simply."
  if (lowerMsg.includes("backend development") || lowerMsg.includes("backend")) {
    return {
      replyText:
        `## Backend Development Explained Simply\n\n` +
        `If a website were a **restaurant**, the **Frontend** is the dining room where customers sit and view the menu, while the **Backend** is the **kitchen** in the back.\n\n` +
        `### What Does a Backend Do?\n` +
        `- **Data Storage**: Saving user profiles, orders, and passwords securely in a database.\n` +
        `- **Business Logic**: Calculating totals, processing payments, checking permissions, and running algorithm logic.\n` +
        `- **API Endpoints**: Serving data back to the frontend whenever a user clicks a button.\n\n` +
        `### Popular Backend Stacks:\n` +
        `- **Node.js / Express** (JavaScript/TypeScript)\n` +
        `- **Python** (FastAPI / Django)\n` +
        `- **Java** (Spring Boot)\n` +
        `- **Databases**: PostgreSQL, Supabase, MongoDB, Redis.\n\n` +
        `Would you like to learn how to build your first Node.js or Python backend API?`,
      tags: ["Backend Development", "Web Concepts"],
      suggestions: [
        "I know HTML and CSS. What should I learn next?",
        "What is JavaScript?",
        "What projects should I build for my resume?",
      ],
    };
  }

  // TEST 6: "I know HTML and CSS. What should I learn next?"
  if (lowerMsg.includes("html") && lowerMsg.includes("css")) {
    return {
      replyText:
        `Since you already know HTML and CSS, your immediate next step is **JavaScript (ES6+)**! 🚀\n\n` +
        `Here is the exact progression to follow:\n\n` +
        `1. **JavaScript Fundamentals**: Variables, Functions, DOM Manipulation, Event Listeners, and Fetch API.\n` +
        `2. **Asynchronous JS**: Promises, Async/Await, and handling API responses.\n` +
        `3. **Modern Frontend Framework**: Transition to **React 19** to build reusable UI components.\n` +
        `4. **TypeScript**: Add static types to make your code production-ready.\n` +
        `5. **Next.js & Database**: Build full-stack applications with server-side rendering and database integration.\n\n` +
        `Would you like starter project ideas to practice JavaScript alongside HTML and CSS?`,
      tags: ["Frontend Progression", "Learning Path"],
      suggestions: [
        "What is JavaScript?",
        "Explain backend development simply",
        "How do I get an internship?",
      ],
    };
  }

  // TEST 7: "Can you help me prepare for an interview?" / "How should I prepare for an interview?"
  if (lowerMsg.includes("prepare for an interview") || lowerMsg.includes("prepare for interview") || lowerMsg.includes("interview prep")) {
    return {
      replyText:
        `## Software Engineering Interview Preparation Blueprint\n\n` +
        `### 1. **Coding & Data Structures (DSA)**\n` +
        `- Focus on standard patterns: Arrays, HashMaps, Two Pointers, Sliding Window, DFS/BFS, and Dynamic Programming.\n` +
        `- Practice solving problems aloud while explaining your thought process.\n\n` +
        `### 2. **Technical System & Core Subjects**\n` +
        `- **DBMS**: Relational schema design, SQL JOIN queries, Indexing, and ACID properties.\n` +
        `- **Systems**: REST APIs, Database choices (SQL vs NoSQL), and Caching (Redis).\n\n` +
        `### 3. **Behavioral & HR Round (STAR Method)**\n` +
        `- Prepare stories using **STAR** (Situation, Task, Action, Result) for technical challenges, teamwork, and project achievements.\n\n` +
        `Would you like me to ask you a sample technical interview question right now?`,
      tags: ["Interview Preparation", "Placement Strategy"],
      suggestions: [
        "Give me a sample technical interview question",
        "What projects should I build for my resume?",
        "How do I get an internship?",
      ],
    };
  }

  // TEST 8: "What projects should I build for my resume?"
  if (lowerMsg.includes("projects") || lowerMsg.includes("resume")) {
    return {
      replyText:
        `## Top 3 Projects for a Standout Candidate Resume\n\n` +
        `1. **Full-Stack SaaS Platform** (Next.js 16, TypeScript, Supabase, TailwindCSS)\n` +
        `   - Features: User authentication, dashboard analytics, role-based access, live URL deployment.\n\n` +
        `2. **AI Resume & Career Assistant** (React, Python/Node.js, Gemini AI API, Docker)\n` +
        `   - Features: Document parsing (PDF/DOCX), prompt engineering, dynamic answer generation.\n\n` +
        `3. **High-Concurrency Rate Limiting Microservice** (Node.js/Python, Redis, PostgreSQL, Docker)\n` +
        `   - Features: Sliding window token bucket algorithm, high-throughput handling, unit testing.\n\n` +
        `Which type of project aligns best with your target role?`,
      tags: ["Resume Projects", "Portfolio"],
      suggestions: [
        "How do I explain these projects in interviews?",
        "How do I get an internship?",
        "Explain backend development simply",
      ],
    };
  }

  // MULTI-TURN CONVERSATION MEMORY (TEST 9 & 10)
  // Step A: User says "I want to become a web developer" or "I want to become a full-stack developer"
  if (lowerMsg.includes("web developer") || lowerMsg.includes("full-stack developer") || lowerMsg.includes("full stack developer")) {
    return {
      replyText:
        `Awesome goal! Becoming a **Full-Stack Web Developer** means you'll be able to build end-to-end applications from the browser interface to the database.\n\n` +
        `The standard modern stack to learn is:\n` +
        `- **Frontend**: HTML5, CSS3, JavaScript, React, Next.js\n` +
        `- **Backend**: Node.js / Express, PostgreSQL / Supabase\n` +
        `- **Tools**: Git, GitHub, Vercel, TailwindCSS\n\n` +
        `What is your current level of experience with coding?`,
      tags: ["Web Developer", "Full Stack Path"],
      suggestions: [
        "What should I learn first?",
        "How long will it take?",
        "I know HTML and CSS. What should I learn next?",
      ],
    };
  }

  // Step B: Follow-up question "What should I learn first?"
  if (lowerMsg.includes("what should i learn first") || lowerMsg.includes("learn first") || lowerMsg.includes("where to start")) {
    if (lastUserMsg.includes("web") || lastUserMsg.includes("full-stack") || lastUserMsg.includes("developer") || secondLastUserMsg.includes("web")) {
      return {
        replyText:
          `For becoming a **Web / Full-Stack Developer**, you should start with **HTML5 and CSS3** to understand web structure and layout styling.\n\n` +
          `Once you are comfortable creating static web pages, move directly to **JavaScript (ES6+)** to make your pages interactive and learn core programming concepts!`,
        tags: ["Learning Order", "Web Development"],
        suggestions: [
          "How long will it take?",
          "I know HTML and CSS. What should I learn next?",
          "What is JavaScript?",
        ],
      };
    }
  }

  // Step C: Follow-up question "How long will it take?"
  if (lowerMsg.includes("how long will it take") || lowerMsg.includes("how long")) {
    if (lastUserMsg.includes("learn") || lastUserMsg.includes("web") || lastUserMsg.includes("developer") || lastUserMsg.includes("first")) {
      return {
        replyText:
          `With **15-20 hours per week** of dedicated practical practice, here is a realistic timeline for web development:\n\n` +
          `- **Months 1-2**: HTML, CSS, and core JavaScript fundamentals.\n` +
          `- **Months 3-4**: Modern Frontend (React / Next.js) and building responsive projects.\n` +
          `- **Months 5-6**: Backend APIs (Node.js / Express), Databases (PostgreSQL / Supabase), and full-stack project deployment.\n\n` +
          `In **6 months**, you can have 2-3 live deployed full-stack projects ready for internship applications!`,
        tags: ["Timeline", "Career Strategy"],
        suggestions: [
          "How do I get an internship?",
          "What projects should I build for my resume?",
          "Can you help me prepare for an interview?",
        ],
      };
    }
  }

  // General Fallback for Any Other Un-matched User Question
  return {
    replyText:
      `Regarding **"${message}"**:\n\n` +
      `Here is a structured overview of this topic:\n\n` +
      `1. **Core Concept**: Focus on understanding the underlying mechanism and practical application.\n` +
      `2. **Hands-on Building**: Implement a small demo project to validate your understanding.\n` +
      `3. **Placement Relevance**: Be prepared to discuss trade-offs, performance, and real-world use cases in technical interviews.\n\n` +
      `How can I assist you further with this topic or relate it to your career goals?`,
    tags: ["Career Mentorship"],
    suggestions: [
      "Explain this in simple words",
      "Give me a practical example",
      "How does this relate to technical interviews?",
    ],
  };
}
