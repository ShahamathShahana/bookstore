import React from "react";

const OrderList = ({ orders }) => {
  const total = orders.reduce((sum, book) => sum + book.price, 0);

  return (
    <div style={{ border: "1px solid #000", padding: "15px", borderRadius: "5px" }}>
      <h2>🛒 Order List</h2>
      {orders.length === 0 ? (
        <p>No books ordered yet.</p>
      ) : (
        <ul>
          {orders.map((book, index) => (
            <li key={index}>
              {book.title} - ₹{book.price}
            </li>
          ))}
        </ul>
      )}
      <h3>Total: ₹{total}</h3>
    </div>
  );
};

export default OrderList;
