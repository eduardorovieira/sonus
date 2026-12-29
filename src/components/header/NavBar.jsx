import { useState } from "react";
import Search from "./Search";
import BtnsNavBar from "./BtnsNavBar";

function NavBar({ filterSongsByCategory, termoBusca, onBuscar, categories }) {
  return (
    <nav>
      <BtnsNavBar
        filterSongsByCategory={filterSongsByCategory}
        categories={categories}
      />

      <Search termoBusca={termoBusca} onBuscar={onBuscar} />
    </nav>
  );
}

export default NavBar;
