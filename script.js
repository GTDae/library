// The Odin Project: Library

// ---------- Data ----------
// The books live in this array. The page is only ever a picture of it.

const myLibrary = [];

// A class is a cleaner way to write a constructor and its prototype methods
// in one block. Underneath it is still the same thing: typeof Book is
// "function", and toggleRead still lives on Book.prototype.
class Book {
  // The constructor method runs when "new Book(...)" is called.
  constructor(title, author, pages, read) {
    this.id = crypto.randomUUID(); // unique and stable, even if books are removed or reordered
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
  }

  // Methods written here go on Book.prototype, so every book shares one copy.
  toggleRead() {
    this.read = !this.read;
  }

  // A getter looks like a property from outside: book.statusText, no brackets.
  get statusText() {
    return this.read ? "Read" : "Not read yet";
  }
}

function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
  return book;
}

// ---------- Display ----------
// Wipes the page's list and rebuilds it from the array, every time.
// Slower than patching one card, but the page can never disagree with the data.

const libraryElement = document.querySelector("#library");

function createBookCard(book) {
  const card = document.createElement("article");
  card.classList.add("book");
  card.classList.toggle("is-read", book.read);
  card.dataset.id = book.id; // ties this card to its book object

  const title = document.createElement("h2");
  title.textContent = book.title;

  const author = document.createElement("p");
  author.classList.add("author");
  author.textContent = `by ${book.author}`;

  const pages = document.createElement("p");
  pages.classList.add("pages");
  pages.textContent = `${book.pages} pages`;

  const status = document.createElement("p");
  status.classList.add("status");
  status.textContent = book.statusText;

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.dataset.action = "remove";
  removeButton.textContent = "Remove";

  const toggleButton = document.createElement("button");
  toggleButton.type = "button";
  toggleButton.dataset.action = "toggle";
  toggleButton.textContent = book.read ? "Mark as unread" : "Mark as read";

  const buttons = document.createElement("div");
  buttons.classList.add("book-buttons");
  buttons.append(toggleButton, removeButton);

  card.append(title, author, pages, status, buttons);
  return card;
}

function displayLibrary() {
  libraryElement.replaceChildren(...myLibrary.map(createBookCard));
}

// ---------- Buttons on the cards ----------

function removeBookFromLibrary(id) {
  const index = myLibrary.findIndex((book) => book.id === id);
  if (index !== -1) {
    myLibrary.splice(index, 1);
  }
}

// One listener on the container handles every card, including cards that
// do not exist yet. The click bubbles up from the button to here.
libraryElement.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const id = button.closest(".book").dataset.id;

  if (button.dataset.action === "remove") {
    removeBookFromLibrary(id);
  }

  if (button.dataset.action === "toggle") {
    myLibrary.find((book) => book.id === id).toggleRead();
  }

  displayLibrary();
});

// ---------- New book form ----------

const dialog = document.querySelector("#book-dialog");
const form = document.querySelector("#book-form");

// The form has novalidate, so the browser shows no messages of its own.
// Each function returns the message to show, or "" when the field is fine.
const validators = {
  title: (input) => (input.value.trim() === "" ? "The book's title must be filled!" : ""),
  author: (input) => (input.value.trim() === "" ? "The author name must be filled!" : ""),
  pages(input) {
    if (input.value.trim() === "") return "The number of pages must be filled!";
    // The browser already compares the number with the min, max and step
    // attributes and reports the result on input.validity.
    if (input.validity.badInput) return "Pages must be a number.";
    if (input.validity.stepMismatch) return "Pages must be a whole number.";
    if (input.validity.rangeUnderflow) return "A book needs at least 1 page.";
    if (input.validity.rangeOverflow) return "That is too many pages. The limit is 10000.";
    return "";
  },
};

// Runs one field's validator and shows the result. Returns true when valid.
function showField(name) {
  const input = form.elements[name];
  input.setCustomValidity(""); // clear our last message, so validity shows the browser's own findings
  const message = validators[name](input);
  input.setCustomValidity(message); // marks the field invalid for the browser and for CSS
  input.setAttribute("aria-invalid", String(message !== ""));
  document.querySelector(`#${name}-error`).textContent = message;
  return message === "";
}

function clearErrors() {
  for (const name of Object.keys(validators)) {
    form.elements[name].setCustomValidity("");
    form.elements[name].removeAttribute("aria-invalid");
    document.querySelector(`#${name}-error`).textContent = "";
  }
}

document.querySelector("#new-book").addEventListener("click", () => {
  form.reset();
  clearErrors();
  dialog.showModal(); // modal: the rest of the page is blocked and Escape closes it
});

document.querySelector("#cancel").addEventListener("click", () => {
  dialog.close();
});

// Once a field is showing an error, re-check it on every keystroke
// so the message goes away the moment the mistake is fixed.
form.addEventListener("input", (event) => {
  const { name } = event.target;
  if (name in validators && event.target.hasAttribute("aria-invalid")) showField(name);
});

form.addEventListener("submit", (event) => {
  // A form's default action is to send its data to a server and reload the page.
  // There is no server here, so stop that and handle the data ourselves.
  event.preventDefault();

  const invalid = Object.keys(validators).filter((name) => !showField(name));
  if (invalid.length > 0) {
    form.elements[invalid[0]].focus();
    return; // the dialog stays open and no book is added
  }

  const data = new FormData(form);
  addBookToLibrary(
    data.get("title").trim(),
    data.get("author").trim(),
    Number(data.get("pages")),
    data.has("read"), // an unticked checkbox is simply left out of the form data
  );

  displayLibrary();
  dialog.close();
});

// ---------- Starting books ----------

addBookToLibrary("Fiela se Kind", "Dalene Matthee", 350, true);
addBookToLibrary("Jock of the Bushveld", "Percy FitzPatrick", 475, true);
addBookToLibrary("Cry, the Beloved Country", "Alan Paton", 256, false);
addBookToLibrary("Long Walk to Freedom", "Nelson Mandela", 630, false);
addBookToLibrary("Born a Crime", "Trevor Noah", 304, true);

// A Song of Ice and Fire. Page counts are the US first edition hardcovers.
addBookToLibrary("A Game of Thrones", "George R. R. Martin", 694, true);
addBookToLibrary("A Clash of Kings", "George R. R. Martin", 768, true);
addBookToLibrary("A Storm of Swords", "George R. R. Martin", 973, true);
addBookToLibrary("A Feast for Crows", "George R. R. Martin", 753, true);
addBookToLibrary("A Dance with Dragons", "George R. R. Martin", 1056, true);

// The Kingkiller Chronicle. Hardcover page counts.
addBookToLibrary("The Name of the Wind", "Patrick Rothfuss", 662, true);
addBookToLibrary("The Wise Man's Fear", "Patrick Rothfuss", 994, true);

displayLibrary();
