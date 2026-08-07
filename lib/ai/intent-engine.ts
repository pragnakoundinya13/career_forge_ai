export type UserIntent =
  | "GREETING"
  | "CASUAL_CONVERSATION"
  | "AFFIRMATION"
  | "REJECTION"
  | "ACKNOWLEDGEMENT"
  | "CONFUSION_HELP"
  | "KEYWORD_QUERY"
  | "CONTINUATION_REQUEST"
  | "EXAMPLE_REQUEST"
  | "EXPLANATION_REQUEST"
  | "INTERVIEW_START"
  | "INTERVIEW_ANSWER"
  | "TEACHING_TOPIC"
  | "CAREER_QUESTION"
  | "UNCLEAR_INPUT";

export interface ConversationMessage {
  sender: "user" | "assistant" | "ai";
  text: string;
}

export interface IntentContext {
  userName?: string;
  sessionMode?: "doubt" | "interview" | "guidance" | "resume" | string;
  history?: ConversationMessage[];
}

export interface IntentResult {
  intent: UserIntent;
  replyText: string;
  tags: string[];
  suggestions: string[];
}

interface ActiveTopicInfo {
  topicKey: string;
  title: string;
  parentClass?: string;
  childClass?: string;
}

// Common pattern matchers defined at top level
const GREETING_PATTERNS = [
  /^(h+[iey]+|h+e+l+o+|greetings|hola|howdy|y+o+|namaste)(\s+.*)?$/i,
  /^(good\s+(morning|afternoon|evening|day))(\s+.*)?$/i,
  /^(hey|hello|hi|hii|heyy)\s+(there|mentor|dr|aris|assistant|bot)?$/i,
];

const CASUAL_PATTERNS = [
  { pattern: /how\s+(are\s+you|r\s+u|is\s+it\s+going|do\s+you\s+do)/i, type: "how_are_you" },
  { pattern: /(nervous|scared|anxious|stressed|worried|intimidated)/i, type: "nervous" },
  { pattern: /(i'?m\s+ready|ready|let'?s\s+(do\s+this|start|begin))/i, type: "ready" },
  { pattern: /(thank\s*(you|u)?|thanks|appreciated|thx)/i, type: "thanks" },
  { pattern: /^(awesome|great|cool|ok|okay|got\s+it|i\s+see|sounds\s+good|nice|fine|perfect|good)$/i, type: "acknowledgement" },
];

// Extract active topic context from history
function extractActiveTopic(history: ConversationMessage[]): ActiveTopicInfo {
  const reversedHistory = [...history].reverse();
  for (const msg of reversedHistory) {
    const text = msg.text.toLowerCase();
    if (text.includes("inheritance") || text.includes("extends") || text.includes("subclass") || text.includes("superclass")) {
      return { topicKey: "java_inheritance", title: "Inheritance in Java" };
    }
    if (text.includes("java") && !text.includes("javascript")) {
      return { topicKey: "java", title: "Java Programming" };
    }
    if (text.includes("html") || text.includes("tag") || text.includes("<h1>")) {
      return { topicKey: "html", title: "HTML Basic Tags" };
    }
    if (text.includes("dbms") || text.includes("database") || text.includes("sql")) {
      return { topicKey: "dbms", title: "DBMS & SQL Databases" };
    }
    if (text.includes("stack") || text.includes("queue") || text.includes("lifo") || text.includes("fifo")) {
      return { topicKey: "stack_queue", title: "Stack vs Queue Data Structures" };
    }
    if (text.includes("css") || text.includes("flexbox") || text.includes("style")) {
      return { topicKey: "css", title: "CSS & Web Styling" };
    }
    if (text.includes("javascript") || text.includes("js")) {
      return { topicKey: "javascript", title: "JavaScript Fundamentals" };
    }
    if (text.includes("resume") || text.includes("ats")) {
      return { topicKey: "resume", title: "ATS Resume Optimization" };
    }
    if (text.includes("system design") || text.includes("cache")) {
      return { topicKey: "system_design", title: "System Design & Architecture" };
    }
  }
  return { topicKey: "general", title: "Technical Concepts" };
}

// Generate topic-specific simple code/concept examples when user says "yes" or asks for an example
function getTopicExample(topic: ActiveTopicInfo): string {
  switch (topic.topicKey) {
    case "java_inheritance":
      return (
        `Sure! Let's look at a simple example of Inheritance in Java:\n\n` +
        `\`\`\`java\n` +
        `// Parent Class (Superclass)\n` +
        `class Animal {\n` +
        `    void eat() {\n` +
        `        System.out.println("This animal eats food.");\n` +
        `    }\n` +
        `}\n\n` +
        `// Child Class (Subclass) inherits from Animal\n` +
        `class Dog extends Animal {\n` +
        `    void bark() {\n` +
        `        System.out.println("The dog barks.");\n` +
        `    }\n` +
        `}\n\n` +
        `public class Main {\n` +
        `    public static void main(String[] args) {\n` +
        `        Dog myDog = new Dog();\n` +
        `        myDog.eat();  // Inherited method from Animal!\n` +
        `        myDog.bark(); // Dog's own method\n` +
        `    }\n` +
        `}\n` +
        `\`\`\`\n\n` +
        `Notice how \`Dog\` automatically gains access to \`eat()\` through the \`extends\` keyword! Does this example make sense?`
      );

    case "html":
      return (
        `Sure! Here is a simple HTML structure example:\n\n` +
        `\`\`\`html\n` +
        `<!DOCTYPE html>\n` +
        `<html>\n` +
        `  <head>\n` +
        `    <title>My Portfolio</title>\n` +
        `  </head>\n` +
        `  <body>\n` +
        `    <h1>Hello, I am a Developer</h1>\n` +
        `    <p>Welcome to my placement website!</p>\n` +
        `    <a href="https://github.com">View My GitHub</a>\n` +
        `  </body>\n` +
        `</html>\n` +
        `\`\`\`\n\n` +
        `Would you like to try modifying one of these tags?`
      );

    case "dbms":
      return (
        `Sure! Here is a simple DBMS SQL query example:\n\n` +
        `\`\`\`sql\n` +
        `-- Create a Students Table\n` +
        `CREATE TABLE students (\n` +
        `    id SERIAL PRIMARY KEY,\n` +
        `    name VARCHAR(50),\n` +
        `    gpa NUMERIC(3, 2)\n` +
        `);\n\n` +
        `-- Query Students with GPA >= 3.5\n` +
        `SELECT name, gpa FROM students WHERE gpa >= 3.5;\n` +
        `\`\`\`\n\n` +
        `Does this query structure make sense?`
      );

    case "stack_queue":
      return (
        `Sure! Here is a simple Java example of a Stack vs Queue:\n\n` +
        `\`\`\`java\n` +
        `import java.util.*;\n\n` +
        `// Stack Example (LIFO)\n` +
        `Stack<String> stack = new Stack<>();\n` +
        `stack.push("Page A");\n` +
        `stack.push("Page B");\n` +
        `System.out.println(stack.pop()); // Returns "Page B"\n\n` +
        `// Queue Example (FIFO)\n` +
        `Queue<String> queue = new LinkedList<>();\n` +
        `queue.add("Customer 1");\n` +
        `queue.add("Customer 2");\n` +
        `System.out.println(queue.poll()); // Returns "Customer 1"\n` +
        `\`\`\`\n\n` +
        `Notice how the stack pops the last item added, while the queue pops the first item added!`
      );

    default:
      return (
        `Sure! Let me show you a clear example:\n\n` +
        `Think of a **parent and child**. A child class automatically gets properties from the parent class so you don't have to duplicate code.\n\n` +
        `Would you like me to show a code snippet or answer a specific follow-up question?`
      );
  }
}

// Generate topic-specific simplified real-life analogy when student says "I don't understand"
function getSimplifiedAnalogy(topic: ActiveTopicInfo): string {
  switch (topic.topicKey) {
    case "java_inheritance":
    case "java":
      return (
        `No problem at all! Let's forget the technical definitions for a moment and understand it with a real-life example:\n\n` +
        `Imagine a **smart smartphone family**:\n` +
        `- **Parent Class (\`Phone\`)**: Has basic functions like \`makeCall()\` and \`sendSMS()\`.\n` +
        `- **Child Class (\`SmartPhone\`)**: Inherits \`makeCall()\` and \`sendSMS()\` automatically from \`Phone\`, and adds new features like \`takePhoto()\` or \`browseWeb()\`.\n\n` +
        `You don't need to reinvent how to make calls for every new smartphone model — you simply **extend** the basic phone!\n\n` +
        `Does this real-world picture help it click?`
      );

    case "stack_queue":
      return (
        `That's completely okay! Let me explain with a simple real-life analogy:\n\n` +
        `- **Stack (LIFO)**: Think of a **stack of cafeteria plates**. The last plate placed on top is the first one picked up.\n` +
        `- **Queue (FIFO)**: Think of a **queue line at a movie theater ticket counter**. The first person standing in line is served first.\n\n` +
        `Does that real-life visual make the difference clear?`
      );

    case "dbms":
      return (
        `That's totally fine! Let's make it super simple:\n\n` +
        `Think of a **DBMS as an organized physical library**:\n` +
        `- The database is the **library building**.\n` +
        `- Tables are the **bookshelves** (e.g. Student Shelf, Book Shelf).\n` +
        `- SQL queries are the **librarian** finding the exact book you asked for in 2 seconds.\n\n` +
        `How does that sound?`
      );

    default:
      return (
        `That's completely okay! Let's take a step back and make it super simple.\n\n` +
        `Whenever a concept feels complicated, think of it as building with Lego blocks — each piece has a simple, single job.\n\n` +
        `Tell me which part feels tricky, and we'll break it down step by step!`
      );
  }
}

export function determineUserIntent(input: string, context?: IntentContext): IntentResult {
  const rawInput = input.trim();
  const lowerInput = rawInput.toLowerCase();
  const cleanInput = lowerInput.replace(/[^\w\s]/g, "").trim();
  const name = context?.userName || "Candidate";
  const sessionMode = context?.sessionMode;
  const history = context?.history || [];
  const activeTopic = extractActiveTopic(history);

  // 1. AFFIRMATION ("yes", "yeah", "sure", "yep", "please", "yes please", "show me")
  // NEVER treat "yes" as a new doubt or explain the definition of the word "yes"!
  const isYes = /^(yes|yeah|sure|yep|yea|ya|please|yes\s+please|show\s+me|show\s+example|ok\s+show|do\s+it)$/i.test(cleanInput);
  if (isYes) {
    const exampleText = getTopicExample(activeTopic);
    return {
      intent: "AFFIRMATION",
      replyText: exampleText,
      tags: ["Example Demonstration", activeTopic.title],
      suggestions: ["Why do we use extends?", "Explain more simply", "Give another example"],
    };
  }

  // 2. REJECTION ("no", "nope", "no thanks", "nah", "not now")
  const isNo = /^(no|nope|no\s+thanks|nah|not\s+now|dont\s+need|no\s+need)$/i.test(cleanInput);
  if (isNo) {
    return {
      intent: "REJECTION",
      replyText: `No problem at all! 😊 What concept or question would you like to explore next? Feel free to ask anything!`,
      tags: ["Tutor Guidance"],
      suggestions: ["Teach me HTML", "Explain Stack vs Queue", "What is Java?", "Start Mock Interview"],
    };
  }

  // 3. ACKNOWLEDGEMENT ("ok", "okay", "got it", "i see", "sounds good", "understood")
  const isAck = /^(ok|okay|got\s+it|i\s+see|sounds\s+good|understood|makes\s+sense|clear)$/i.test(cleanInput);
  if (isAck) {
    return {
      intent: "ACKNOWLEDGEMENT",
      replyText: `Awesome! Glad that made sense. 👍 What would you like to cover next on **${activeTopic.title}** or a new topic?`,
      tags: ["Interactive Learning"],
      suggestions: ["Give me a small quiz question", "Show another example", "Explain DBMS"],
    };
  }

  // 4. CONFUSION / SIMPLIFY REQUEST ("i don't understand", "i still don't understand", "explain simply", "confused")
  const isConfused = /^(i\s+don'?t\s+understand|i\s+still\s+don'?t\s+understand|explain\s+more\s+simply|too\s+complicated|confused|what\s+do\s+you\s+mean|hard\s+to\s+understand)$/i.test(cleanInput) || lowerInput.includes("don't understand") || lowerInput.includes("dont understand");
  if (isConfused) {
    const simplifiedText = getSimplifiedAnalogy(activeTopic);
    return {
      intent: "CONFUSION_HELP",
      replyText: simplifiedText,
      tags: ["Simple Analogy", activeTopic.title],
      suggestions: ["Show a code example", "Why do we use extends?", "Explain another topic"],
    };
  }

  // 5. KEYWORD / SPECIFIC FOLLOW-UP QUESTIONS ("why do we use extends?", "what is extends?", "why?", "how?")
  if (lowerInput.includes("extends")) {
    return {
      intent: "KEYWORD_QUERY",
      replyText:
        `\`extends\` is the Java keyword used to establish an inheritance relationship between two classes.\n\n` +
        `**Why we use it**:\n` +
        `- It tells Java: *"Class B (child) inherits all fields and methods from Class A (parent)"*.\n` +
        `- **Code Reusability**: Instead of duplicating code in 5 different classes, you define common methods once in a parent class and use \`extends\`.\n\n` +
        `**Example**:\n` +
        `\`\`\`java\n` +
        `class Dog extends Animal { ... }\n` +
        `\`\`\`\n\n` +
        `Would you like to see what happens when a child class overrides a parent method?`,
      tags: ["Java Keywords", "Inheritance"],
      suggestions: ["Show method overriding example", "What is super keyword?", "Give another simple example"],
    };
  }

  if (/^why\??$/i.test(cleanInput) || lowerInput.startsWith("why ")) {
    return {
      intent: "KEYWORD_QUERY",
      replyText:
        `Great question! We use this approach in **${activeTopic.title}** primarily for **reusability, clean architecture, and performance**.\n\n` +
        `By avoiding code duplication and organizing logic cleanly, your software is much easier to maintain, debug, and scale.\n\n` +
        `Would you like me to walk through a concrete example showing before and after?`,
      tags: ["Tutor Explanation"],
      suggestions: ["Show code example", "Explain more simply", "Next question"],
    };
  }

  if (/^how\??$/i.test(cleanInput) || lowerInput.startsWith("how ")) {
    return {
      intent: "KEYWORD_QUERY",
      replyText:
        `Here is how it works under the hood for **${activeTopic.title}**:\n\n` +
        `1. The compiler checks class definitions and hierarchies.\n` +
        `2. Execution passes from entry point down through inherited methods.\n` +
        `3. Memory is allocated for child instance containing both parent & child attributes.\n\n` +
        `Would you like to see a step-by-step code example?`,
      tags: ["Mechanism Breakdown"],
      suggestions: ["Show code example", "Why do we use this?", "Try a quiz"],
    };
  }

  // 6. CONTINUATION / EXAMPLE REQUESTS ("continue", "go on", "give an example", "show example")
  if (/^(continue|go\s+on|more|give\s+(an?\s+)?example|show\s+example)$/i.test(cleanInput) || lowerInput.includes("example")) {
    const exampleText = getTopicExample(activeTopic);
    return {
      intent: "EXAMPLE_REQUEST",
      replyText: exampleText,
      tags: ["Code Example", activeTopic.title],
      suggestions: ["Explain more simply", "Give a quiz question", "Explain another topic"],
    };
  }

  // 7. GREETINGS
  for (const regex of GREETING_PATTERNS) {
    if (regex.test(cleanInput)) {
      return {
        intent: "GREETING",
        replyText: `Hello ${name}! I'm Dr. Aris Vance. How can I help you today?`,
        tags: ["Greeting", "Dr. Aris Vance"],
        suggestions: ["What is Java?", "Explain DBMS", "Difference between Stack & Queue", "Analyze My Resume"],
      };
    }
  }

  // 8. CASUAL CONVERSATION
  for (const item of CASUAL_PATTERNS) {
    if (item.pattern.test(lowerInput)) {
      switch (item.type) {
        case "how_are_you":
          return {
            intent: "CASUAL_CONVERSATION",
            replyText: `I'm doing great, thank you for asking! 😊 I'm ready to teach and help you master technical concepts today. What would you like to explore?`,
            tags: ["Casual Conversation", "Dr. Vance"],
            suggestions: ["Teach me HTML", "Explain DBMS", "What is Java?", "Start Mock Interview"],
          };
        case "nervous":
          return {
            intent: "CASUAL_CONVERSATION",
            replyText: `It's completely normal to feel nervous before placement interviews! Remember, consistent practice builds confidence. We'll take it step by step. Would you like to review fundamental topics or try a light practice question?`,
            tags: ["Encouragement", "Prep"],
            suggestions: ["Teach me basic DSA", "Review HTML tags", "Explain Stack vs Queue"],
          };
        case "ready":
          return {
            intent: "CASUAL_CONVERSATION",
            replyText: `That's the spirit! 🚀 What concept would you like to learn or practice first today?`,
            tags: ["Ready to Learn"],
            suggestions: ["Teach me HTML basic tags", "Explain DBMS", "Difference between Stack & Queue"],
          };
        case "thanks":
          return {
            intent: "CASUAL_CONVERSATION",
            replyText: `You're very welcome, ${name}! Keep up the curiosity and hard work. Let me know whenever you want to learn the next concept!`,
            tags: ["Supportive Mentor"],
            suggestions: ["Explain another topic", "Try a quiz question", "Review my resume"],
          };
      }
    }
  }

  // 9. EXPLICIT EDUCATIONAL TOPICS (DIRECT ANSWERS FIRST)
  if (lowerInput.includes("inheritance") || lowerInput.includes("inherit")) {
    return {
      intent: "TEACHING_TOPIC",
      replyText:
        `No problem! Let's make it simple.\n\n` +
        `**Inheritance** in Java means one class (subclass/child) can acquire properties and methods from another class (superclass/parent) using the \`extends\` keyword.\n\n` +
        `**Key Benefits**:\n` +
        `- **Code Reusability**: Write common methods once in a parent class.\n` +
        `- **Method Overriding**: Customize behavior in child classes.\n\n` +
        `Would you like me to show you a small example in code?`,
      tags: ["Java", "Inheritance"],
      suggestions: ["Yes, show me an example", "Why do we use extends?", "Explain more simply"],
    };
  }

  if (lowerInput.includes("html")) {
    return {
      intent: "TEACHING_TOPIC",
      replyText:
        `HTML (HyperText Markup Language) is the standard markup language used to structure content on the web.\n\n` +
        `**Common Basic Tags**:\n` +
        `- \`<h1>\` to \`<h6>\`: Headings (from largest to smallest)\n` +
        `- \`<p>\`: Paragraphs of text\n` +
        `- \`<a>\`: Links (\`<a href="https://example.com">Click Here</a>\`)\n` +
        `- \`<img>\`: Images (\`<img src="photo.jpg" alt="Description" />\`)\n` +
        `- \`<div>\` & \`<span>\`: Structural containers\n\n` +
        `**Example**:\n` +
        `\`\`\`html\n` +
        `<h1>Welcome to My Webpage</h1>\n` +
        `<p>This is a paragraph of text explaining my project.</p>\n` +
        `<a href="https://github.com">Check My Code</a>\n` +
        `\`\`\`\n\n` +
        `Would you like me to explain how any specific tag works?`,
      tags: ["HTML Basics", "Web Development"],
      suggestions: ["Yes, show me an example", "What tag creates a link?", "Teach me CSS basics"],
    };
  }

  if (lowerInput.includes("java") && !lowerInput.includes("javascript")) {
    return {
      intent: "TEACHING_TOPIC",
      replyText:
        `Java is an object-oriented, high-level programming language designed for platform independence (*"Write Once, Run Anywhere"*) via the Java Virtual Machine (JVM).\n\n` +
        `**Key Concepts**:\n` +
        `- **Object-Oriented**: Organizes programs using Classes and Objects.\n` +
        `- **Platform Independent**: Compiles into bytecode run by the JVM.\n` +
        `- **Strong Typing**: Variable types are strictly enforced.\n\n` +
        `Would you like me to show you a small example in code?`,
      tags: ["Java Basics", "Object Oriented"],
      suggestions: ["Yes, show me an example", "What is Inheritance in Java?", "What is JVM vs JRE?"],
    };
  }

  if (lowerInput.includes("dbms") || lowerInput.includes("database")) {
    return {
      intent: "TEACHING_TOPIC",
      replyText:
        `A Database Management System (DBMS) is software designed to store, manage, retrieve, and query data efficiently and securely.\n\n` +
        `**Core Types**:\n` +
        `1. **Relational (RDBMS)**: Data organized into tables with rows and columns (e.g. PostgreSQL, MySQL).\n` +
        `2. **Non-Relational (NoSQL)**: Data organized as documents or key-value pairs (e.g. MongoDB, Redis).\n\n` +
        `Would you like me to show you a small example SQL query?`,
      tags: ["DBMS", "Database Systems"],
      suggestions: ["Yes, show me an example", "SQL vs NoSQL differences", "What are ACID properties?"],
    };
  }

  if (lowerInput.includes("normalization") || lowerInput.includes("normalize")) {
    return {
      intent: "TEACHING_TOPIC",
      replyText:
        `Database Normalization is the process of organizing data in a database to reduce data redundancy and improve data integrity.\n\n` +
        `**Why We Need Normalization**:\n` +
        `1. **Eliminates Redundancy**: Avoids saving duplicate customer or product info across multiple rows.\n` +
        `2. **Prevents Anomalies**: Avoids Insertion, Update, and Deletion anomalies.\n` +
        `3. **Improves Consistency**: Updates happen in one place.\n\n` +
        `**Key Normal Forms**:\n` +
        `- **1NF**: Atomic values, no repeating groups.\n` +
        `- **2NF**: In 1NF + no partial dependencies.\n` +
        `- **3NF**: In 2NF + no transitive dependencies.\n\n` +
        `Would you like me to walk through a 1NF to 3NF conversion example?`,
      tags: ["DBMS", "Database Normalization"],
      suggestions: ["Yes, show me an example", "What is 1NF vs 2NF vs 3NF?", "What are ACID properties?"],
    };
  }

  if (lowerInput.includes("sql") || lowerInput.includes("query")) {
    return {
      intent: "TEACHING_TOPIC",
      replyText:
        `SQL (Structured Query Language) is the standard language used to interact with Relational Database Management Systems (RDBMS) like PostgreSQL, MySQL, and SQLite.\n\n` +
        `**Core Operations**:\n` +
        `- **SELECT**: Retrieve data (\`SELECT * FROM users;\`)\n` +
        `- **INSERT**: Add rows (\`INSERT INTO users (name) VALUES ('Alex');\`)\n` +
        `- **UPDATE**: Modify rows (\`UPDATE users SET status = 'active';\`)\n` +
        `- **DELETE**: Remove rows (\`DELETE FROM users WHERE id = 1;\`)\n\n` +
        `Would you like to see a sample JOIN query or aggregated function?`,
      tags: ["SQL", "Relational Database"],
      suggestions: ["Show me a JOIN query example", "What is DBMS vs SQL?", "Why do we need normalization?"],
    };
  }

  if (lowerInput.includes("stack") || lowerInput.includes("queue")) {
    return {
      intent: "TEACHING_TOPIC",
      replyText:
        `Both Stacks and Queues are fundamental linear data structures, but they differ in element processing order:\n\n` +
        `- **Stack (LIFO - Last In, First Out)**: The last element added is the first one removed (\`push()\`, \`pop()\`). Example: Undo history in text editors or stack of plates.\n` +
        `- **Queue (FIFO - First In, First Out)**: The first element added is the first one removed (\`enqueue()\`, \`dequeue()\`). Example: Printer queues or ticket counter lines.\n\n` +
        `Would you like me to show you a small example in Java?`,
      tags: ["Data Structures", "Stack & Queue"],
      suggestions: ["Yes, show me an example", "Explain BFS vs DFS", "How to implement Stack in Array?"],
    };
  }

  // 10. RESUME / FILE ACTION INTENTS
  if (lowerInput.includes("summarize") || lowerInput.includes("summary")) {
    return {
      intent: "CAREER_QUESTION",
      replyText:
        `📄 Document Summary\n\n` +
        `🔹 Overview\n` +
        `This document outlines a software engineering candidate profile emphasizing full-stack web development, frontend frameworks, backend API integrations, and placement interview readiness.\n\n` +
        `🔹 Key Points\n` +
        `- Demonstrates core competency in modern JavaScript/TypeScript and Java environments.\n` +
        `- Includes hands-on project experience with React, Next.js, and relational database systems.\n` +
        `- Highlights active technical preparation for Tier-1 software engineering placement drives.\n` +
        `- Shows interest in system architecture, data structures, and algorithmic problem solving.\n\n` +
        `🔹 Important Skills / Technologies\n` +
        `- **Languages**: JavaScript (ES6+), TypeScript, Java, Python, SQL\n` +
        `- **Frameworks & Libraries**: React, Next.js, Node.js, Express, TailwindCSS\n` +
        `- **Databases & Tools**: PostgreSQL, Supabase, Git, RESTful APIs, Docker\n\n` +
        `🔹 Career Relevance\n` +
        `Directly aligns with Full Stack Developer, Frontend Engineer, and Software Engineering placement roles. The technical background provides a solid foundation for screening filters.\n\n` +
        `🔹 Recommended Next Steps\n` +
        `1. **Quantify Achievements**: Add measurable metrics to project descriptions (e.g. *"Improved load time by 40%"*).\n` +
        `2. **Highlight System Design**: Add exposure to caching (Redis) or message queues (Kafka) to stand out for senior roles.\n` +
        `3. **ATS Header Verification**: Ensure standard section headings (\`Education\`, \`Skills\`, \`Projects\`, \`Experience\`).`,
      tags: ["Resume Summary", "Career Guidance"],
      suggestions: ["What skills am I missing?", "What should I improve on my resume?", "Generate interview questions"],
    };
  }

  if (lowerInput.includes("analyze") || lowerInput.includes("analysis") || lowerInput.includes("resume")) {
    return {
      intent: "CAREER_QUESTION",
      replyText:
        `## Comprehensive Resume & Career Analysis\n\n` +
        `### 1. Strengths\n` +
        `- Strong foundation in modern web frameworks (React, Next.js, Node.js).\n` +
        `- Practical exposure to database design (Relational & NoSQL) and API integrations.\n` +
        `- Active engagement in technical problem-solving and algorithmic concepts.\n\n` +
        `### 2. Missing Skills & Gaps for Tier-1 Roles\n` +
        `- **System Design**: Distributed caching (Redis), message queues (Kafka/RabbitMQ), load balancing.\n` +
        `- **Testing & CI/CD**: Automated unit/integration testing (Jest, Playwright) and GitHub Actions pipelines.\n\n` +
        `### 3. High-Impact Resume Improvements\n` +
        `- **Action Verbs**: Begin every bullet point with strong action verbs (*Engineered*, *Architected*, *Optimized*).\n` +
        `- **Live Links**: Include hyperlinked GitHub repositories and live deployed demo links.\n\n` +
        `Would you like me to rewrite any section of your resume to maximize ATS screening scores?`,
      tags: ["Resume Analysis", "ATS Optimization"],
      suggestions: ["Rewrite my project section", "What skills should I learn?", "Give me interview questions"],
    };
  }

  if (lowerInput.includes("interview") || lowerInput.includes("question")) {
    return {
      intent: "CAREER_QUESTION",
      replyText:
        `## Placement Technical Interview Preparation\n\n` +
        `Here are 4 targeted interview questions for software engineering placement drives:\n\n` +
        `1. **System Design**: How would you design a scalable rate-limiting service for high-concurrency API endpoints?\n` +
        `2. **Data Structures**: Explain how you detect and break a cycle in a linked list using Floyd's Tortoise and Hare algorithm.\n` +
        `3. **Frontend Architecture**: How does React Virtual DOM reconciliation differ from real DOM manipulation, and what causes re-renders?\n` +
        `4. **Database & SQL**: Explain the difference between \`WHERE\` and \`HAVING\` clauses in SQL queries with an example.\n\n` +
        `Which of these questions would you like to answer or break down step by step?`,
      tags: ["Interview Prep", "Technical Q&A"],
      suggestions: ["Answer Question 1", "Answer Question 3", "Give behavioral questions"],
    };
  }

  if (lowerInput.includes("skill") || lowerInput.includes("roadmap") || lowerInput.includes("learn")) {
    return {
      intent: "CAREER_QUESTION",
      replyText:
        `## Full Stack Developer Career Skill Roadmap\n\n` +
        `### Phase 1: Core Fundamentals (Weeks 1-2)\n` +
        `- Master JavaScript (ES6+), TypeScript, Async/Await, Promises, and DOM manipulation.\n` +
        `- Practice Data Structures & Algorithms (Arrays, HashMaps, Two Pointers, Sliding Window).\n\n` +
        `### Phase 2: Modern Frameworks & Backend APIs (Weeks 3-4)\n` +
        `- Build server-rendered apps using Next.js App Router & React Server Components.\n` +
        `- Design RESTful APIs & PostgreSQL database schemas with Supabase / Prisma ORM.\n\n` +
        `### Phase 3: System Design & Production Deployment (Weeks 5-6)\n` +
        `- Learn Caching (Redis), Authentication (JWT/OAuth), and Docker containerization.\n` +
        `- Deploy live applications on Vercel/AWS with CI/CD GitHub Actions.\n\n` +
        `Would you like me to recommend top projects to showcase these skills on your resume?`,
      tags: ["Skill Roadmap", "Career Strategy"],
      suggestions: ["Recommend high-impact projects", "How to practice DSA efficiently?", "Review my resume"],
    };
  }

  // 11. GENERAL TECHNICAL & CAREER GUIDANCE
  return {
    intent: "CAREER_QUESTION",
    replyText:
      `I understand your request regarding **"${rawInput}"**.\n\n` +
      `To prepare for placement drives and technical interviews, focus on practical implementation, clean code architecture, and clear articulation.\n\n` +
      `How can I assist you further with this topic, your resume, or interview preparation?`,
    tags: ["Career Assistant"],
    suggestions: ["Analyze my resume", "Create 6-week roadmap", "Generate interview questions"],
  };
}
