import React, { useEffect, useState } from 'react';

function ViewBooks() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch('https://8080-efefaaffbdabbeeeaedbaffdcafabafadfdbafa.premiumproject.examly.io/getAllBooks')
      .then(res => res.json())
      .then(data => setBooks(data))
      .catch(err => console.error("Error fetching books:", err));
  }, []);

  return (
    <div>
      <h2>Book List</h2>
      <table border="1" cellPadding="10" cellSpacing="0" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th>Title</th>
            <th>Author</th>
            <th>Genre</th>
            <th>ISBN</th>
            <th>Publisher</th>
            <th>Year Published</th>
          </tr>
        </thead>
        <tbody>
          {books.length > 0 ? (
            books.map((book, index) => (
              <tr key={index}>
                <td>{book.bookTitle}</td>
                <td>{book.authorName}</td>
                <td>{book.genre}</td>
                <td>{book.isbn}</td>
                <td>{book.publisher}</td>
                <td>{book.yearPublished}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>No books available</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ViewBooks;
