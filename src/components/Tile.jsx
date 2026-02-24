export default function Tile({ letter, status }) {
  const colorClasses = {
    correct: "bg-green-500 text-white border-green-500",
    present: "bg-yellow-500 text-white border-yellow-500",
    absent: "bg-gray-500 text-white border-gray-500",
    empty: "border-2 border-gray-300",
  };

  const animationClass =
    status && status !== "empty" ? "animate-flip" : letter ? "animate-pop" : "";

  return (
    <div
      className={`
        w-14 h-14 sm:w-16 sm:h-16
        flex items-center justify-center
        text-2xl font-bold uppercase
        border-2 rounded
        select-none
        transition-colors duration-300
        ${colorClasses[status] || colorClasses.empty}
        ${animationClass}
      `}
    >
      {letter}
    </div>
  );
}
