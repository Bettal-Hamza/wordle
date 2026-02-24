import { BsBackspace } from "react-icons/bs";

export default function Keyboard({ onKey, onEnter, onDelete, keyColors }) {
  const rows = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"],
  ];

  const statusColors = {
    correct: "bg-green-500 text-white",
    present: "bg-yellow-500 text-white",
    absent: "bg-gray-500 text-white",
  };

  const handleClick = (key) => {
    if (key === "ENTER") {
      onEnter();
    } else if (key === "BACKSPACE") {
      onDelete();
    } else {
      onKey(key);
    }
  };

  return (
    <div className="flex flex-col items-center gap-1.5 mt-4">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-1">
          {row.map((key) => {
            const color = keyColors[key];
            const colorClass = statusColors[color] || "bg-gray-200 text-gray-800";
            const isWide = key === "ENTER" || key === "BACKSPACE";

            return (
              <button
                key={key}
                onClick={() => handleClick(key)}
                className={`
                  ${isWide ? "px-3 sm:px-4 text-xs" : "w-8 sm:w-10"}
                  h-12 sm:h-14
                  rounded font-semibold uppercase
                  flex items-center justify-center
                  cursor-pointer select-none
                  transition-colors duration-200
                  hover:opacity-80 active:scale-95
                  ${colorClass}
                `}
              >
                {key === "BACKSPACE" ? <BsBackspace size={20} /> : key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
