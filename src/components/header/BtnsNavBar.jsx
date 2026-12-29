import { useState } from "react";

function BtnsNavBar({ categories, filterSongsByCategory }) {
  const [activeCategory, setActiveCategory] = useState("Todos");

  function handleCategoryClick(category) {
    setActiveCategory(category);
    filterSongsByCategory(category);
  }

  return (
    <>
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={activeCategory === category ? "active" : null}
          onClick={() => handleCategoryClick(category)}
        >
          {category}
        </button>
      ))}
    </>
  );
}

export default BtnsNavBar;
