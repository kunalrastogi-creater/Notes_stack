import React from "react";
import { FaPlus } from "react-icons/fa";
import NotesStackLogo from "../assets/NotesStackLogo.png"
import "./Navbar.css";

const Navbar = ({ search, setSearch, onAddClick }) => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={NotesStackLogo} alt="NotesStackLogo" width={100} height={50}/>
        <h1 className="navbar-title">Notes  Stack</h1>
      </div>
      <div className="navbar-middle">
        <input
          type="text"
        //   value={search}
        //   onChange={(e) => setSearch(e.target.value)}
          placeholder="Search notes..."
          className="navbar-search"
        />
        </div>
        <div  className="navbar-right">
        <button className="navbar-add-btn" onClick={onAddClick}>
          <FaPlus size={16} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
