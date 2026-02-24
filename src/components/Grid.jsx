import Tile from "./Tile";

export default function Grid({ guesses, currentGuess, currentRow }) {
  const rows = [];

  for (let row = 0; row < 6; row++) {
    const tiles = [];

    if (row < guesses.length) {
      for (let col = 0; col < 5; col++) {
        const { letter, status } = guesses[row][col];
        tiles.push(
          <Tile key={col} letter={letter} status={status} />
        );
      }
    } else if (row === currentRow) {
      for (let col = 0; col < 5; col++) {
        const letter = currentGuess[col] || "";
        tiles.push(
          <Tile key={col} letter={letter} status="empty" />
        );
      }
    } else {
      for (let col = 0; col < 5; col++) {
        tiles.push(
          <Tile key={col} letter="" status="empty" />
        );
      }
    }

    rows.push(
      <div key={row} className="flex gap-1.5 justify-center">
        {tiles}
      </div>
    );
  }

  return <div className="flex flex-col gap-1.5">{rows}</div>;
}
