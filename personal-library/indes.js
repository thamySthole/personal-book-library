let myLibrary = [
  { id: crypto.randomUUID(), bookTitle: "The Hobbit", bookAuthor: "J.R.R. Tolkien", bookPages: 310, read: true },
  { id: crypto.randomUUID(), bookTitle: "1984", bookAuthor: "George Orwell", bookPages: 328, read: false }
];

function displayBooks() {
  // loop through the array and create a card for each book, then append it to the DOM
  const libraryGrid = document.getElementById('library-grid');
  libraryGrid.innerHTML = ''; // Clear existing content
  myLibrary.forEach(book => {
    libraryGrid.innerHTML += `
              <div class="book-card" data-id="${book.id}">
                <div class="book-info">
                    <h3>${book.bookTitle}</h3>
                    <p class="book-author">by ${book.bookAuthor}</p>
                    <p class="book-pages">${book.bookPages} pages</p>
                </div>
                <div class="card-actions">
                    <button class="status-btn read">Read</button>
                    <button id="remove-btn" class="remove-btn">Remove</button>
                </div>
            </div>
    `;
  });
}

function Book(id, bookTitle, bookAuthor, bookPages) {
  let random = crypto.randomUUID()
  // the constructor...
  this.id = random;
  this.bookTitle = bookTitle;
  this.bookAuthor = bookAuthor;
  this.bookPages = bookPages;
  // myLibrary.forEach(book => book.id += random)
}

// get the submit btn for the book form and add an event listener to it, then call the addNewBookToLibrary function
const submitBtn = document.querySelector('.submit-btn');
submitBtn.addEventListener('click', addNewBookToLibrary);


function addNewBookToLibrary() {
  // take  book then store it in the array
  let author = document.getElementById('book-author').value;
  let title = document.getElementById('book-title').value;
  let pages = document.getElementById('book-pages').value;
  addBookToLibrary(title, author, pages);
}

function addBookToLibrary(title, author, pages) {
  // take params, create a book then store it in the array
  const newBook = new Book(title, author, pages);
  myLibrary.push(newBook);
  displayBooks()
  getRemoveBtns()
}
addBookToLibrary();

// remove book from library
function getRemoveBtns() {
  const removeBtn = document.querySelectorAll('#remove-btn');

  removeBtn.forEach(btn => {
    btn.addEventListener('click', removeCard)
  });

  function removeCard(e) {
    console.log(e)
    myLibrary = myLibrary.filter(book => {return parseInt(book.id) != e.target.closest(".book-card").dataset.id})
    e.target.closest(".book-card").remove()


    console.log(myLibrary)
  }
}

getRemoveBtns()