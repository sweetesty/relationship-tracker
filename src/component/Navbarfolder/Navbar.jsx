import {   } from "react-router-dom";
import Button from "./Button";

export default function Navbar(){
     
  return (
    <nav className="bg-pink-500 p-4 flex justify-between items-center text-white">
      <h1 className="text-xl font-bold">💘 Relationship Tracker</h1>

      <div className="hidden md:flex gap-4">
        <Link to="/"><Button text="Home" /></Link>
        <Link to="/moods"><Button text="Moods" /></Link>
        <Link to="/memories"><Button text="Memories" /></Link>
        <Link to="/about"><Button text="About" /></Link>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <Button text="☰" />
      </div>
    </nav>
  );
}

