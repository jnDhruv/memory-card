function Card({ name, icon, handleClick }) {
  return (
    <div className="card" onClick={handleClick}>
      <img src={icon} alt="" />
      <p>{name}</p>
    </div>
  );
}

export default function Playground({
  pokemonList,
  score,
  setScore,
  setBestScore,
  selected,
  setSelected,
  shuffle
}) {
  function handleClick(id) {
    let newScore = 0;
    if (selected.includes(id)) {
      newScore = 0;
      setSelected([]);
    } else {
      newScore = score + 1;
      setSelected((prev) => [...prev, id]);
    }
    setScore(() => newScore);
    setBestScore((prev) => Math.max(prev, newScore));
    shuffle();
  }

  return (
    <section className="playground-grid-container">
      {pokemonList.map((p) => (
        <Card
          key={p.id}
          name={p.name}
          icon={p.icon}
          handleClick={() => handleClick(p.id)}
        />
      ))}
    </section>
  );
}
