import DeleteButton from "../../icons/DeleteButton";
function Search({ termoBusca, onBuscar }) {
  return (
    <div id="searchBox">
      <label htmlFor="searchInput"></label>
      <input
        type="text"
        id="searchInput"
        placeholder="Pesquisar"
        value={termoBusca}
        onChange={(e) => onBuscar(e.target.value)}
      />
      {termoBusca && (
        <button type="button" onClick={() => onBuscar("")}>
          <DeleteButton />
        </button>
      )}
    </div>
  );
}

export default Search;
