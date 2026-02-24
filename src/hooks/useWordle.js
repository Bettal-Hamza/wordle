import { useState, useEffect, useCallback } from "react";
import { checkGuess } from "../utils/wordLogic";

const WORD_LENGTH = 5;
const MAX_ATTEMPTS = 6;

const WORDS = [
  "REACT", "APPLE", "BRAIN", "CRANE", "DANCE",
  "EAGLE", "FLAME", "GRAPE", "HOUSE", "JUICE",
  "KNIFE", "LEMON", "MANGO", "NOBLE", "OCEAN",
  "PEARL", "QUEEN", "RIDER", "STONE", "TIGER",
  "ULTRA", "VALOR", "WHEAT", "YOUTH", "ZEBRA",
  "ADAPT", "BLAZE", "CHARM", "DRIFT", "ELECT",
  "FROST", "GLOBE", "HAVEN", "IVORY", "JOKER",
  "KNOCK", "LUNAR", "MEDAL", "NINJA", "OLIVE",
  "PIANO", "QUILT", "ROGUE", "SMART", "TRAIL",
  "URBAN", "VIVID", "WORLD", "XEROX", "YACHT",
  "ALIEN", "BLACK", "CLICK", "DREAM", "EVENT",
  "FLASH", "GREEN", "HEART", "INPUT", "JEWEL",
  "KAYAK", "LIGHT", "MAGIC", "NERVE", "ORBIT",
  "PIXEL", "QUERY", "RAPID", "SCALE", "THINK",
  "UNITE", "VENOM", "WASTE", "YOUNG", "ZONES",
  "AMAZE", "BONUS", "CHIEF", "DODGE", "EXACT",
  "FORGE", "GUARD", "HUMOR", "IMAGE", "JUDGE",
  "LOTUS", "MARSH", "NOVEL", "OPERA", "PROUD",
  "QUIRK", "REIGN", "SPICE", "TORCH", "UPPER",
  "VIRAL", "WITCH", "RAINY", "SUPER", "PLUMB",
];

function getRandomWord() {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}

function loadSavedState() {
  try {
    const saved = localStorage.getItem("wordle-state");
    if (saved) return JSON.parse(saved);
  } catch {}
  return null;
}

export default function useWordle() {
  const saved = loadSavedState();
  const [targetWord, setTargetWord] = useState(saved?.targetWord || getRandomWord);
  const [guesses, setGuesses] = useState(saved?.guesses || []);
  const [currentGuess, setCurrentGuess] = useState("");
  const [currentRow, setCurrentRow] = useState(saved?.currentRow || 0);
  const [gameStatus, setGameStatus] = useState(saved?.gameStatus || "playing");
  const [keyColors, setKeyColors] = useState(saved?.keyColors || {});

  useEffect(() => {
    try {
      localStorage.setItem(
        "wordle-state",
        JSON.stringify({ targetWord, guesses, currentRow, gameStatus, keyColors })
      );
    } catch {}
  }, [targetWord, guesses, currentRow, gameStatus, keyColors]);

  const updateKeyColors = useCallback((result) => {
    setKeyColors((prev) => {
      const updated = { ...prev };
      const priority = { correct: 3, present: 2, absent: 1 };

      result.forEach(({ letter, status }) => {
        const currentPriority = priority[updated[letter]] || 0;
        const newPriority = priority[status] || 0;
        if (newPriority > currentPriority) {
          updated[letter] = status;
        }
      });

      return updated;
    });
  }, []);

  const handleKey = useCallback(
    (key) => {
      if (gameStatus !== "playing") return;

      if (key === "ENTER") {
        if (currentGuess.length !== WORD_LENGTH) return;

        const result = checkGuess(currentGuess, targetWord);
        const newGuesses = [...guesses, result];
        setGuesses(newGuesses);
        updateKeyColors(result);

        if (currentGuess === targetWord) {
          setGameStatus("win");
        } else if (newGuesses.length >= MAX_ATTEMPTS) {
          setGameStatus("lose");
        }

        setCurrentRow((prev) => prev + 1);
        setCurrentGuess("");
        return;
      }

      if (key === "BACKSPACE") {
        setCurrentGuess((prev) => prev.slice(0, -1));
        return;
      }

      if (/^[A-Z]$/.test(key) && currentGuess.length < WORD_LENGTH) {
        setCurrentGuess((prev) => prev + key);
      }
    },
    [gameStatus, currentGuess, targetWord, guesses, updateKeyColors]
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.toUpperCase();

      if (key === "ENTER") {
        handleKey("ENTER");
      } else if (key === "BACKSPACE") {
        handleKey("BACKSPACE");
      } else if (/^[A-Z]$/.test(key)) {
        handleKey(key);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKey]);

  const resetGame = useCallback(() => {
    setTargetWord(getRandomWord());
    setGuesses([]);
    setCurrentGuess("");
    setCurrentRow(0);
    setGameStatus("playing");
    setKeyColors({});
    localStorage.removeItem("wordle-state");
  }, []);

  return {
    guesses,
    currentGuess,
    currentRow,
    gameStatus,
    targetWord,
    keyColors,
    handleKey,
    resetGame,
  };
}
