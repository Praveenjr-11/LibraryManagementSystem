import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import AddBook from './components/AddBook';
import ViewBooks from './components/ViewBooks';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div>
      <header>
        <h1>Neo Library Book Management</h1>
        <nav>
          <Link to="/">Home</Link> | <Link to="/add">Add Book</Link> | <Link to="/books">Books</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddBook />} />
        <Route path="/books" element={<ViewBooks />} />
      </Routes>
      
      <Footer />
    </div>
  );
}

export default App;