//A1. Variables & Data Types

//  Create variables for a note's title (string),
//  whether it's pinned (boolean),
//  and a list of tags (array).
//  Log each one along with its type using typeof.

const title = "My First Note";
const isPinned = false;
const tags = ["personal", "todo"];
 
console.log(title, typeof title);
console.log(isPinned, typeof isPinned);
console.log(tags, typeof tags);

//A2. A Simple Function

//  Write a function (regular or arrow — your choice) called makeNote(title, content) 
//  that returns an object with title, content, and createdAt (use new Date()).
//  Call it once and log the result.

const makeNote = (title, content) => {
  return { title, content, createdAt: new Date() };
};
 
console.log(makeNote("Groceries", "Milk, eggs, bread"));

//A3. Arrays: Loop Through Notes

//Create an array of 3 note objects (title + content).
//  Use .map() to create a new array containing only the titles. Log the result.

const notes = [
  { title: "Groceries", content: "Milk, eggs" },
  { title: "Workout", content: "Legs day" },
  { title: "Reading", content: "Finish chapter 3" },
];
 
const titles = notes.map(note => note.title);
console.log(titles);

//A4. Destructuring & Template Literals

//Take one note object and destructure title and content out of it. 
// Use a template literal to log a sentence like: "Groceries: Milk, eggs".

const { title: notesTitle, content} = notes[0];
console.log(`${notesTitle}: ${content}`);

//A5. Async/Await Basics

async function getSampleData() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  const data = await response.json();
  console.log(data);
}
 
getSampleData();