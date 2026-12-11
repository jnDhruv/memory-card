import { useEffect, useState } from "react";
import "../styles/game.css";
import Scoreboard from "./Scoreboard";
import Playground from "./Playground";

export default function GameArea() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  const [pokemonList, setPokemonList] = useState([]);
  const [selected, setSelected] = useState([]);

  function shuffle() {
    const copy = [...pokemonList];

    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    setPokemonList(copy);
  }

  useEffect(() => {
    async function fetchList() {
      try {
        const uniqueIds = new Set();

        while (uniqueIds.size < 12) {
          const num = Math.floor(Math.random() * 1000) + 1;
          uniqueIds.add(num);
        }

        const randomIds = [...uniqueIds];
        const baseUrl = "https://pokeapi.co/api/v2/pokemon/";

        const pokemons = await Promise.all(
          randomIds.map(async (id) => {
            try {
              const pokemon_response = await fetch(baseUrl + id, {
                method: "GET",
              });

              const pokemon_data = await pokemon_response.json();

              return {
                id: pokemon_data.id,
                name: pokemon_data.name,
                icon: pokemon_data.sprites.other["official-artwork"]
                  .front_default,
              };
            } catch (e) {
              console.log(e);
            }
          }),
        );

        setPokemonList(pokemons);
      } catch (e) {
        console.log(e);
      }
    }

    fetchList();
  }, []);

  return (
    <main>
      <Scoreboard score={score} bestScore={bestScore} setScore={setScore} setSelected={setSelected} />
      <Playground
        pokemonList={pokemonList}
        score={score}
        setScore={setScore}
        setBestScore={setBestScore}
        selected={selected}
        setSelected={setSelected}
        shuffle={shuffle}
      />
    </main>
  );
}
