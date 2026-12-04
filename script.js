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
