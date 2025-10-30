
async function getBooks() {
  try {
    const response = await fetch("https://upadhayay.github.io/got_books.json");
    const data = await response.json();

    const booksDiv = document.getElementById("books-grid");

    for (let book of data.books) {
      const newBookDiv = document.createElement("div");
      newBookDiv.classList.add("books", "book-content"); 

      const bookImgDiv = document.createElement("div");
      bookImgDiv.classList.add("book-image");
      const bookImg = document.createElement("img");
      bookImg.src = "books.png";
      bookImg.alt = book.title + " cover";

      const bookTitle = document.createElement("h3");
      bookTitle.textContent = book.title;

      const bookYear = document.createElement("p");
      bookYear.innerHTML = "<strong>Year:</strong> " + book.year;

      const bookStatus = document.createElement("p");
      bookStatus.textContent = book.published ? "Published" : "Pending";

      const textDiv = document.createElement("div");
      bookImgDiv.appendChild(bookImg);
      textDiv.appendChild(bookTitle);
      textDiv.appendChild(bookYear);
      textDiv.appendChild(bookStatus);

      newBookDiv.appendChild(bookImgDiv);
      newBookDiv.appendChild(textDiv);

      booksDiv.appendChild(newBookDiv);
    }

    } catch(error){
        console.error("Error Fetching Data: ", error);
    }
}

getBooks();


