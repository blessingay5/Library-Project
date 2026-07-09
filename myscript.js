//store all books in an array//
const myLibrary = [];

// Book class
function Book(title, author, pages, read = false) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    }
    // a function to take params, create a book then store it in the array
function addBookToLibrary(title, author, pages, read) { 
    return {
    id: crypto.randomUUID(),
    title: title,
    author: author,
    pages: pages,
    read: read
  };
}
