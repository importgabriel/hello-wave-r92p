"use client";

import { useState } from "react";

interface BlueButtonProps {
  label?: string;
}

export default function BlueButton({ label = "Click Me" }: BlueButtonProps) {
  const [clicked, setClicked] = useState(false);

  return (
    <button
      onClick={() => setClicked((prev) => !prev)}
      className="
        px-8 py-3
        bg-blue-600 hover:bg-blue-700 active:bg-blue-800
        text-white font-semibold text-lg
        rounded-xl shadow-md
        transition-all duration-150 ease-in-out
        focus:outline-none focus:ring-4 focus:ring-blue-300
      "
      aria-pressed={clicked}
    >
      {clicked ? "Hello back!" : label}
    </button>
  );
}
