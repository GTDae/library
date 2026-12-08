# library

The Library project from [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-library), JavaScript course. A small page that keeps a list of books: add one through a form, remove one, mark one as read.

![The library page with its book cards](docs/screenshot.jpg)

**Live:** https://gtdae.github.io/library/

## How it is put together

- **The data is one array, `myLibrary`.** Every book in it is made with `new Book(...)` and has a unique id from `crypto.randomUUID()`.
- **The page is only a picture of the array.** `displayLibrary()` clears the list and rebuilds every card from the data. Buttons never edit a card. They change the array and call `displayLibrary()` again, so the page cannot drift out of step with the data.
- **Cards know which book they are** through a `data-id` attribute holding the book's id.
- **One click listener** on the list handles every Remove and Mark as read button, including on books added later (event delegation).
- **`Book` is a class** with a `toggleRead` method and a `statusText` getter. Both live on `Book.prototype`, so all books share one copy. It started as a constructor function with a separate prototype method (commits B and F) and was rewritten as a class on a `classes` branch for the Classes lesson (commit I), then merged.
- **The form sits in a `<dialog>`** opened with `showModal()`. Submitting calls `event.preventDefault()`, because a form's default is to send its data to a server and reload the page.
- **The form is validated in JavaScript.** It has `novalidate`, and each field has a function that returns its own message, such as "The author name must be filled!". A title of only spaces counts as empty. Added on a `form-validation` branch for the Form Validation with JavaScript lesson (commit K).
- **Book titles are written with `textContent`,** so a title containing HTML shows as text and is never run.

Nothing is saved. Reload the page and it goes back to the twelve starting books. The project brief says storage is not needed.

The first five starting books are South African: Fiela se Kind, Jock of the Bushveld, Cry, the Beloved Country, Long Walk to Freedom and Born a Crime. Their page counts are sample data and differ by edition.

The other seven are two fantasy series I have read in full: the five published books of A Song of Ice and Fire by George R. R. Martin, and the two published novels of The Kingkiller Chronicle by Patrick Rothfuss. Those page counts are the hardcover first editions as listed on Wikipedia.

## Checked

25 jsdom checks driving the real page: adding through the form, the custom error messages, removing the right book, toggling one book without touching the others, unique ids, and `Book` refusing to run without `new`. Layout checked by headless Chrome screenshot.
