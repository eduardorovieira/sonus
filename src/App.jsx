import { useState, useEffect, useLayoutEffect } from "react";
import Footer from "./components/Footer";
import Header from "./components/header/Header";
import Grid from "./components/Grid";

function App() {
  const urlApi =
    "https://firestore.googleapis.com/v1/projects/sonus-openapi/databases/(default)/documents/playlist";

  //estados
  const [theme, setTheme] = useState(() => {
    const saveTheme = localStorage.getItem("theme");
    return saveTheme ? saveTheme : "light";
  });

  const [allSongs, setAllSongs] = useState([]);
  const [filteredSongs, setFilteredSongs] = useState([]);
  const [selectedSong, setSelectedSong] = useState(null);
  const [termoBusca, setTermoBusca] = useState("");
  const [categoriaAtual, setCategoriaAtual] = useState("Todos");

  const categories = [
    "Todos",
    ...new Set(
      allSongs
        .map((song) => song.fields.categoria?.stringValue)
        .filter(Boolean),
    ),
  ];

  console.log(categories)
//
  function filterSongsByCategory(category) {
    setCategoriaAtual(category);
  }

  useLayoutEffect(() => {
    //aplica o tema antes da renderização
    document.body.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  //busca os sons na API do Firebase e atualiza os estados allSongs e filteredSongs
  useEffect(() => {
    async function fetchSongs() {
      try {
        const response = await fetch(urlApi, { cache: "no-cache" });
        const data = await response.json();
        if (data.documents) {
          setAllSongs(data.documents);
          setFilteredSongs(data.documents);
        }
      } catch (error) {
        console.error(error);
      }
    }
    fetchSongs();
  }, []);

  function handleSongClick(song) {
    setSelectedSong(song);
  }
  useEffect(() => {
    const normalizar = (texto) =>
      texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();

    const filtered = allSongs.filter((song) => {
      const songCategory = song.fields.categoria?.stringValue;
      const songTitle = song.fields.titulo?.stringValue ?? "";

      const passaCategoria =
        categoriaAtual === "Todos" ||
        songCategory?.toLowerCase() === categoriaAtual.toLowerCase();

      const passaBusca = normalizar(songTitle).includes(normalizar(termoBusca));

      return passaCategoria && passaBusca;
    });

    setFilteredSongs(filtered);
  }, [allSongs, categoriaAtual, termoBusca]);

  //função utilizada pelo navbar para filtar os sons por categoria
  return (
    <>
      <Header
        theme={theme}
        setTheme={setTheme}
        filterSongsByCategory={filterSongsByCategory}
        termoBusca={termoBusca}
        onBuscar={setTermoBusca}
        categories={categories}
      />
      <Grid
        songs={filteredSongs}
        onSongClick={handleSongClick}
        selectedSong={selectedSong}
      />
      <Footer selectedSong={selectedSong} />
    </>
  );
}

export default App;
