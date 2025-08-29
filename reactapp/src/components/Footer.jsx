import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-800 text-white text-center py-3 mt-6">
      © {new Date().getFullYear()} Library Book Management App
    </footer>
  );
}

export default Footer;
