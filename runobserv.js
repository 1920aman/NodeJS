console.log("1 start scripts");

Promise.resolve().then(() => console.log("2.microtask1"));/// high priority

setTimeout(() => console.log("3. timer1"), 0);

const fs = require("fs");
fs.readFile("user.txt", () => console.log("4.io operation "));

setImmediate(() => console.log("5 immediate 1"));

process.on("exit", (code) => {
  console.log("6. Exit event");
});

console.log("7. End script");
