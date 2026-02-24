export function checkGuess(guess, targetWord) {
  const result = Array(5).fill(null);
  const targetLetters = targetWord.split("");
  const used = Array(5).fill(false);

  for (let i = 0; i < 5; i++) {
    if (guess[i] === targetLetters[i]) {
      result[i] = { letter: guess[i], status: "correct" };
      used[i] = true;
    }
  }

  for (let i = 0; i < 5; i++) {
    if (result[i]) continue;

    const matchIndex = targetLetters.findIndex(
      (letter, j) => letter === guess[i] && !used[j]
    );

    if (matchIndex !== -1) {
      result[i] = { letter: guess[i], status: "present" };
      used[matchIndex] = true;
    } else {
      result[i] = { letter: guess[i], status: "absent" };
    }
  }

  return result;
}
