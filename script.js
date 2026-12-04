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

  card.append(title, author, pages, status);
  return card;
}

function displayLibrary() {
  libraryElement.replaceChildren(...myLibrary.map(createBookCard));
}

// ---------- Starting books ----------

addBookToLibrary("Fiela se Kind", "Dalene Matthee", 350, true);
addBookToLibrary("Jock of the Bushveld", "Percy FitzPatrick", 475, true);
addBookToLibrary("Cry, the Beloved Country", "Alan Paton", 256, false);
addBookToLibrary("Long Walk to Freedom", "Nelson Mandela", 630, false);
addBookToLibrary("Born a Crime", "Trevor Noah", 304, true);

displayLibrary();
