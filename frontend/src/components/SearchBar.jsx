import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) onSearch(input.trim().toLowerCase());
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search muscle (e.g. chest, legs, biceps)..."
        style={{ padding: "10px", width: "250px" }}
      />
      <button type="submit" style={{ marginLeft: "10px", padding: "10px" }}>
        Search
      </button>
    </form>
  );
};

export default SearchBar;
