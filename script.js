// The Odin Project: Library

// ---------- Data ----------
// The books live in this array. The page is only ever a picture of it.

const myLibrary = [];

// A constructor is a plain function that is called with "new".
// "new" creates an empty object, points "this" at it, and returns it.
function Book(title, author, pages, read) {
  if (!new.target) {
    throw Error("Book is a constructor. Call it with the 'new' keyword.");
  }

  this.id = crypto.randomUUID(); // unique and stable, even if books are removed or reordered
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

// Methods go on the prototype, not inside the constructor. Every book then
// shares this one function instead of each carrying its own copy.
Book.prototype.toggleRead = function () {
  this.read = !this.read;
};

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
  status.textContent = book.read ? "Read" : "Not read yet";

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

document.querySelector("#new-book").addEventListener("click", () => {
  form.reset();
  dialog.showModal(); // modal: the rest of the page is blocked and Escape closes it
});

document.querySelector("#cancel").addEventListener("click", () => {
  dialog.close();
});

form.addEventListener("submit", (event) => {
  // A form's default action is to send its data to a server and reload the page.
  // There is no server here, so stop that and handle the data ourselves.
  event.preventDefault();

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

displayLibrary();
