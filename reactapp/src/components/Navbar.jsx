import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-grey-800 text-white px-6 py-3 flex justify-between items-center">
      <h1 className="text-lg font-bold">Neo Library Book Management</h1>
      <div>
        <Link className="px-3 hover:underline" to="/">Home</Link>
        <Link className="px-3 hover:underline" to="/add">Add Book</Link>
        <Link className="px-3 hover:underline" to="/books">Books</Link>
      </div>
    </nav>
  );
}

export default Navbar;
