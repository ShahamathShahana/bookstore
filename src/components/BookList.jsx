import React from "react";

const BookList = ({ books, onAdd }) => {
  return (
    <div>
      {books.length === 0 ? (
        <p>No books found.</p>
      ) : (
        books.map((book) => (
          <div
            key={book.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "10px",
              border: "1px solid #ccc",
              marginBottom: "8px",
              borderRadius: "5px",
            }}
          >
            <span>{book.title} - ₹{book.price}</span>
            <button onClick={() => onAdd(book)}>Add to Order</button>
          </div>
        ))
      )}
    </div>
  );
};

export default BookList;
