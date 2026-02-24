import { FaTrophy } from "react-icons/fa";
import { MdReplay } from "react-icons/md";
import { RiEmotionSadLine } from "react-icons/ri";
import Grid from "./components/Grid";
import Keyboard from "./components/Keyboard";
import useWordle from "./hooks/useWordle";

export default function App() {
  const {
    guesses,
    currentGuess,
    currentRow,
    gameStatus,
    targetWord,
    keyColors,
    handleKey,
    resetGame,
  } = useWordle();

  return (
    <div className="min-h-screen flex flex-col items-center py-6 px-4">
      <h1 className="text-4xl font-extrabold tracking-widest text-gray-800 mb-6">
        WORDLE
      </h1>

      {gameStatus === "win" && (
        <div className="mb-4 px-6 py-3 bg-green-100 text-green-800 rounded-lg font-semibold text-lg animate-pop flex items-center gap-2">
          <FaTrophy className="text-yellow-500" /> You Win!
        </div>
      )}
      {gameStatus === "lose" && (
        <div className="mb-4 px-6 py-3 bg-red-100 text-red-800 rounded-lg font-semibold text-lg flex items-center gap-2">
          <RiEmotionSadLine size={22} /> Game Over! Word was: <span className="font-bold">{targetWord}</span>
        </div>
      )}

      {gameStatus !== "playing" && (
        <button
          onClick={resetGame}
          className="mb-4 px-6 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
        >
          <MdReplay size={20} /> Play Again
        </button>
      )}

      <Grid
        guesses={guesses}
        currentGuess={currentGuess}
        currentRow={currentRow}
      />

      <Keyboard
        onKey={(letter) => handleKey(letter)}
        onEnter={() => handleKey("ENTER")}
        onDelete={() => handleKey("BACKSPACE")}
        keyColors={keyColors}
      />
    </div>
  );
}