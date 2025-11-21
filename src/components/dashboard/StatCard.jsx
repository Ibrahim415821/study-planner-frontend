// src/components/StatCard.jsx
import React from "react";

export default function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="bg-white p-5 shadow rounded-xl flex items-center gap-4">
      <div className={`p-3 rounded-full ${color} text-white`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-gray-600 font-medium">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}
