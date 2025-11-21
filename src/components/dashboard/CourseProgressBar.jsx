// src/components/CourseProgressBar.jsx
import React from "react";

export default function CourseProgressBar({ name, color, hours }) {
  const totalGoal = 50; // example max goal
  const progress = Math.min((hours / totalGoal) * 100, 100);

  return (
    <div className="bg-white p-4 shadow rounded-xl">
      <div className="flex justify-between mb-2">
        <span className="font-semibold">{name}</span>
        <span className="text-gray-600">{hours} hrs</span>
      </div>

      <div className="w-full bg-gray-200 h-3 rounded-full">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}
