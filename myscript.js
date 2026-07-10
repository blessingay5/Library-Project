//store all books in an array
const myLibrary = [];

// Book constructor
class book {
    constructor(title, author, pages, isread) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = isread;
    }
}
    // a function to take params, create a book then store it in the array
    //This function should take user input, create a new Book object using your constructor, and push() it into your myLibrary array.
function addBookToLibrary(title, author, pages, isread) {
    const newBook = new book(title, author, pages, isread);
    myLibrary.push(newBook);
    displayLibrary();
}   
// Write a function that loops through myLibrary array and displays each book on the screen.
function displayLibrary() {
    const libraryDiv = document.getElementById('library');
    libraryDiv.innerHTML = ''; // Clear previous content

    myLibrary.forEach((book, index) => {
        const bookDiv = document.createElement('div');
        bookDiv.classList.add('book');

        const title = document.createElement('h3');
        title.textContent = book.title;
        bookDiv.appendChild(title);

        const author = document.createElement('p');
        author.textContent = `Author: ${book.author}`;
        bookDiv.appendChild(author);

        const pages = document.createElement('p');
        pages.textContent = `Pages: ${book.pages}`;
        bookDiv.appendChild(pages);

        const readStatus = document.createElement('p');
        readStatus.textContent = `Read: ${book.read ? 'Yes' : 'No'}`;
        bookDiv.appendChild(readStatus);
            //toggle the read status of a book.
        const toggleButton = document.createElement('button');
        toggleButton.textContent =  book.read ? 'Mark as Unread' : 'Mark as Read'; 
        toggleButton.addEventListener('click', () => {
            book.read = !book.read; // Toggle the read status
            displayLibrary(); // Refresh the display
        });  
        bookDiv.appendChild(toggleButton);

        //delete a book from the library.
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', () => {
            myLibrary.splice(index, 1); // Remove the book from the array
            displayLibrary(); // Refresh the display
        });  
        bookDiv.appendChild(deleteButton);
        //append the bookDiv to the libraryDiv to display it on the page.   
        libraryDiv.appendChild(bookDiv);
    });
} 
//grab the DOM elements for the form and dialog
const bookDialog = document.getElementById('book-dialog');
const newBookBtn = document.getElementById('new-book-btn');
const closeDialogButton = document.getElementById('close-dialog-button');
//add event listeners to the buttons to open and close the dialog
newBookBtn.addEventListener('click', () => {
    bookDialog.showModal();
});

closeDialogButton.addEventListener('click', () => {
    bookDialog.close();
});

//grab the form element and add an event listener for form submission
const bookForm = document.getElementById('book-form');
bookForm.addEventListener('submit', (event) => {
    event.preventDefault();
    //grab the input values from the form fields
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const pages = parseInt(document.getElementById('pages').value);
    const read = document.getElementById('read').checked;

    addBookToLibrary(title, author, pages, read);

    // Reset form
    bookForm.reset();
    bookDialog.close(); // Close the dialog after adding the book
});
// add an initial book manually so the screen isn't empty when the page loads
addBookToLibrary('The Hobbit', 'J.R.R. Tolkien', 310, true);
addBookToLibrary('1984', 'George Orwell', 328, false);
addBookToLibrary('To Kill a Mockingbird', 'Harper Lee', 281, true);

