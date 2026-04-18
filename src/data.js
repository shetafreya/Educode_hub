const topicData = {
  beginner: {
    level: "Beginner",
    sections: [
      {
        title: "🚀 Getting Started",
        topics: ["What is JavaScript?", "How JS Works", "Variables", "Data Types", "Operators"]
      },
      {
        title: "🔀 Control Flow",
        topics: ["if / else", "switch Statement", "Ternary Operator", "for Loop", "while Loop", "do...while Loop"]
      },
      {
        title: "⚡ Functions",
        topics: ["Function Declaration", "Function Expression", "Arrow Functions", "Parameters & Return", "Scope"]
      },
      {
        title: "📦 Arrays & Objects",
        topics: ["Arrays Basics", "Array Methods", "Objects Basics", "Dot vs Bracket Notation"]
      }
    ]
  },
  intermediate: {
    level: "Intermediate",
    sections: [
      {
        title: "🎯 Modern JS (ES6+)",
        topics: ["let & const", "Destructuring", "Spread & Rest", "Template Literals", "Default Parameters"]
      },
      {
        title: "⏳ Async JavaScript",
        topics: ["Callbacks", "Promises", "async / await", "fetch API", "Error Handling"]
      },
      {
        title: "🧩 Advanced Functions",
        topics: ["Closures", "Higher-Order Functions", "map / filter / reduce", "Currying"]
      },
      {
        title: "🏗️ OOP",
        topics: ["Prototypes", "Classes", "Inheritance", "this Keyword"]
      }
    ]
  },
  advanced: {
    level: "Advanced",
    sections: [
      {
        title: "🔧 JS Internals",
        topics: ["Event Loop", "Call Stack", "Microtasks vs Macrotasks", "Memory Management"]
      },
      {
        title: "🛡️ Patterns",
        topics: ["Design Patterns", "Module Pattern", "Observer Pattern", "Singleton", "Factory"]
      },
      {
        title: "⚙️ Web APIs",
        topics: ["Web Workers", "Service Workers", "IndexedDB", "WebSockets", "Intersection Observer"]
      },
      {
        title: "🚀 Performance",
        topics: ["Code Splitting", "Lazy Loading", "Debounce & Throttle", "Memoization", "Virtual DOM"]
      }
    ]
  }
};

export default topicData;