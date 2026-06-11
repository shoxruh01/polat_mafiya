import React from "react";
import "./Header.css";
import {
  FiUser,
  FiSearch,
  FiHeart,
  FiShoppingCart,
} from "react-icons/fi";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <h1>Furniro</h1>
      </div>

      <nav className="nav">
        <a href="/">Home</a>
        <a href="/">Shop</a>
        <a href="/">About</a>
        <a href="/">Contact</a>
      </nav>

      <div className="icons">
        <FiUser />
        <FiSearch />
        <FiHeart />
        <FiShoppingCart />
      </div>
    </header>
  );
};

export default Header;