import React from 'react';
import { Check, Trash2 } from 'lucide-react';

export default function SessionItem({ session, course, toggleComplete, onDelete }) {
  return (
    <div className="flex items-center justify-between p-3 border rounded-lg bg-white dark:bg-gray-800">
      <div className="flex items-center space-x-3">
        <div className={`w-3 h-3 rounded-full ${course?.color || 'bg-gray-400'}`} />
        <div>
          <p className={`font-medium ${session.completed ? 'line-through text-gray-500' : 'text-gray-900 dark:text-gray-100'}`}>{session.title}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">{course?.name}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <span className="text-sm text-gray-900 dark:text-gray-100">{session.duration}h</span>
        <button onClick={toggleComplete} className={`p-2 rounded ${session.completed ? 'bg-green-100 text-green-600' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 hover:bg-gray-200'}`}>
          <Check className="w-4 h-4" />
        </button>
        <button onClick={onDelete} className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
