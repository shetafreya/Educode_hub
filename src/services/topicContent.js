// topicContent.js
// Arguments: (level, topic) — level first, topic second

const topicDetails = {
  "What is JavaScript?": {
    explanation:
      "JavaScript is a lightweight, interpreted, object-oriented programming language with first-class functions. It is the scripting language of the Web, used to make websites interactive. JavaScript runs in the browser AND on the server (Node.js).",
    syntax: `// JS runs in browser and Node.js
console.log("Hello, World!");

// Embed in HTML
<script src="app.js"></script>`,
    example: `// Browser: manipulate DOM
document.getElementById("btn").addEventListener("click", () => {
  document.getElementById("msg").textContent = "Hello JS!";
});

// Node.js: server-side
const http = require("http");
http.createServer((req, res) => {
  res.write("Hello from Node!");
  res.end();
}).listen(3000);`
  },

  Variables: {
    explanation:
      "Variables store data values. JavaScript has three keywords: var (function-scoped, old), let (block-scoped, reassignable), and const (block-scoped, cannot be reassigned). Always prefer const, use let when reassignment is needed, avoid var.",
    syntax: `const  CONSTANT_VALUE = value;   // cannot reassign
let    mutableValue   = value;   // can reassign
var    oldStyle       = value;   // avoid`,
    example: `const PI = 3.14159;
let count = 0;
count = count + 1;   // ✅ let can be reassigned

const name = "Riya";
// name = "Jay";     // ❌ TypeError — const can't be reassigned

// Block scope
{
  let blockVar = "only inside here";
}
// console.log(blockVar); // ❌ ReferenceError`
  },

  "Data Types": {
    explanation:
      "JavaScript has 8 data types: 7 primitives (String, Number, Boolean, undefined, null, BigInt, Symbol) and 1 object type (Object, which includes Arrays and Functions). Use typeof to check a value's type.",
    syntax: `typeof value   // returns type as string`,
    example: `console.log(typeof "hello");     // "string"
console.log(typeof 42);          // "number"
console.log(typeof true);        // "boolean"
console.log(typeof undefined);   // "undefined"
console.log(typeof null);        // "object" ← known JS quirk
console.log(typeof {});          // "object"
console.log(typeof []);          // "object"
console.log(typeof function(){}); // "function"

// BigInt
const big = 9007199254740991n;
console.log(typeof big);         // "bigint"`
  },

  "Arrow Functions": {
    explanation:
      "Arrow functions provide a shorter syntax for writing functions. They do not have their own 'this' binding — they inherit 'this' from the surrounding scope. Best used for callbacks and short utility functions.",
    syntax: `// Traditional
function add(a, b) { return a + b; }

// Arrow
const add = (a, b) => a + b;

// Multi-line arrow
const greet = (name) => {
  const msg = \`Hello, \${name}!\`;
  return msg;
};`,
    example: `const square = n => n * n;
console.log(square(5));   // 25

const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log(doubled);     // [2, 4, 6, 8, 10]

// 'this' in arrow vs regular
function Timer() {
  this.seconds = 0;
  setInterval(() => {
    this.seconds++;   // ✅ 'this' refers to Timer
  }, 1000);
}`
  },

  Closures: {
    explanation:
      "A closure is a function that has access to variables from its outer (enclosing) scope even after the outer function has returned. Closures are created every time a function is created. They are used for data privacy, factory functions, and callbacks.",
    syntax: `function outer() {
  let privateVar = 0;
  return function inner() {
    privateVar++;
    return privateVar;
  };
}`,
    example: `function makeCounter() {
  let count = 0;   // private — cannot access from outside
  return {
    increment: () => ++count,
    decrement: () => --count,
    get:       () => count
  };
}

const counter = makeCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.decrement()); // 1
console.log(counter.get());       // 1

// count is NOT accessible directly
// console.log(count); // ❌ ReferenceError`
  },

  "Event Loop": {
    explanation:
      "The Event Loop is JavaScript's mechanism for handling asynchronous operations. JS is single-threaded — the event loop monitors the Call Stack and the Callback Queue. When the stack is empty, it moves callbacks from the queue to the stack. Microtasks (Promises) run before macrotasks (setTimeout).",
    syntax: `// Order: Synchronous → Microtasks → Macrotasks
console.log("1 - sync");
Promise.resolve().then(() => console.log("2 - microtask"));
setTimeout(() => console.log("3 - macrotask"), 0);
console.log("4 - sync");`,
    example: `// Output order:
// 1 - sync
// 4 - sync
// 2 - microtask  ← Promise runs before setTimeout
// 3 - macrotask

async function demo() {
  console.log("A");
  await fetch("https://api.example.com/data");
  console.log("B");   // runs after fetch resolves
}
demo();
console.log("C");   // runs before B
// Output: A → C → B`
  },

  Promises: {
    explanation:
      "A Promise represents an asynchronous operation that may complete in the future. It can be in one of three states: pending, fulfilled, or rejected. Promises avoid callback hell and can be chained with .then() and .catch().",
    syntax: `const promise = new Promise((resolve, reject) => {
  // async work here
  if (success) resolve(value);
  else reject(error);
});

promise
  .then(value => { /* handle success */ })
  .catch(error => { /* handle error */ })
  .finally(() => { /* always runs */ });`,
    example: `function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id, name: "Riya" });
      } else {
        reject(new Error("Invalid ID"));
      }
    }, 1000);
  });
}

fetchUser(1)
  .then(user => console.log("Got:", user))
  .catch(err => console.error("Error:", err.message));

// Promise.all — run multiple in parallel
Promise.all([fetchUser(1), fetchUser(2)])
  .then(users => console.log("All users:", users));`
  }
};

// Default content for topics not in the details object
const defaultContent = (level, topic) => ({
  explanation: `${topic} is an important concept in ${level} JavaScript. It is widely used in modern JavaScript development to write cleaner, more efficient, and maintainable code.`,
  syntax: `// ${topic} — basic syntax
// (varies depending on use case)
// Refer to MDN docs for complete reference`,
  example: `// ${topic} example
console.log("Exploring: ${topic}");

// Practice this concept in your browser console
// or in a Node.js environment`
});

const topicContent = (level, topic) => {
  return topicDetails[topic] || defaultContent(level, topic);
};

export default topicContent;