import React, { useEffect, useState } from "react";
import BookList from "./components/BookList";
import OrderList from "./components/OrderList";
import SearchBar from "./components/SearchBar";
import api from "./services/api";

const App = () => {
  const [books,setBooks] = useState([
    { id: 1, title: "The Great Gatsby", price: 300 },
    { id: 2, title: "To Kill a Mockingbird", price: 250 },
    { id: 3, title: "1984", price: 200 },
    { id: 4, title: "Pride and Prejudice", price: 280 },
  ]);

  const [search, setSearch] = useState("");
  const [orders, setOrders] = useState([]);

  const handleAddToOrder = (book) => {
    setOrders([...orders, book]);
  };

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

useEffect(()=>{
  const getBookList = async () => {
  try {
    const response = await api.get("api/books");
    // return response.data;
    setBooks( response.data)
  } catch (error) {
    console.error("Error fetching profile:", error);
    throw error;
  }
}
getBookList()
},[])
  return (
    <div style={{ display: "flex", padding: "20px" }}>
      <div style={{ flex: 2, marginRight: "20px" }}>
        <h1>📚 Book Store</h1>
        <SearchBar search={search} setSearch={setSearch} />
        <BookList books={filteredBooks} onAdd={handleAddToOrder} />
      </div>
      <div style={{ flex: 1 }}>
        <OrderList orders={orders} />
      </div>
    </div>
  );
};

export default App;
