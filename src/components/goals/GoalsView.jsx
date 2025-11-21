import React, { useState } from 'react';
import { Plus, Check, Trash2, BookOpen } from 'lucide-react';

export default function GoalsView({ courses, goals, addGoal, toggleGoalComplete, deleteGoal, sessions }) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [goalTitle, setGoalTitle] = useState('');
  const [targetHours, setTargetHours] = useState(10);
  const [courseId, setCourseId] = useState(courses[0]?.id || '');
  const [deadline, setDeadline] = useState('');
  const [notes, setNotes] = useState('');
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('deadline');

  const handleAddGoal = () => {
    if (!goalTitle.trim()) return alert('Goal title cannot be empty');
    if (targetHours <= 0) return alert('Target hours must be greater than 0');

    addGoal({
      title: goalTitle,
      targetHours: parseFloat(targetHours),
      courseId: courseId ? parseInt(courseId) : null,
      deadline: deadline || null,
      notes: notes || ''
    });

    setGoalTitle('');
    setTargetHours(10);
    setCourseId(courses[0]?.id || '');
    setDeadline('');
    setNotes('');
    setShowAddForm(false);
  };

  const calculateProgress = (goal) => {
    if (goal.courseId) {
      const course = courses.find(c => c.id === goal.courseId);
      return course ? (course.totalHours / goal.targetHours) * 100 : 0;
    }
    const totalHours = courses.reduce((sum, c) => sum + c.totalHours, 0);
    return (totalHours / goal.targetHours) * 100;
  };

  const getCurrentHours = (goal) => {
    if (goal.courseId) {
      const course = courses.find(c => c.id === goal.courseId);
      return course ? course.totalHours : 0;
    }
    return courses.reduce((sum, c) => sum + c.totalHours, 0);
  };

  let filteredGoals = [...goals];
  if (filter === 'completed') filteredGoals = filteredGoals.filter(g => g.completed);
  if (filter === 'pending') filteredGoals = filteredGoals.filter(g => !g.completed);

  if (sortBy === 'deadline') filteredGoals.sort((a, b) => new Date(a.deadline || 0) - new Date(b.deadline || 0));
  if (sortBy === 'progress') filteredGoals.sort((a, b) => calculateProgress(b) - calculateProgress(a));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Study Goals</h2>
        <button onClick={() => setShowAddForm(!showAddForm)} className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
          <Plus className="w-5 h-5" />
          <span>Add Goal</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex space-x-2">
          <button className={`px-3 py-1 rounded ${filter==='all'?'bg-indigo-500 text-white':'bg-gray-200 text-gray-700'}`} onClick={()=>setFilter('all')}>All</button>
          <button className={`px-3 py-1 rounded ${filter==='pending'?'bg-indigo-500 text-white':'bg-gray-200 text-gray-700'}`} onClick={()=>setFilter('pending')}>Pending</button>
          <button className={`px-3 py-1 rounded ${filter==='completed'?'bg-indigo-500 text-white':'bg-gray-200 text-gray-700'}`} onClick={()=>setFilter('completed')}>Completed</button>
        </div>
        <div className="flex space-x-2">
          <span className="text-gray-600 dark:text-gray-300">Sort by:</span>
          <select value={sortBy} onChange={(e)=>setSortBy(e.target.value)} className="border px-2 py-1 rounded">
            <option value="deadline">Deadline</option>
            <option value="progress">Progress</option>
          </select>
        </div>
      </div>

      {showAddForm && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 space-y-4">
          <h3 className="text-lg font-semibold">New Goal</h3>
          <input type="text" placeholder="Goal Title" value={goalTitle} onChange={e=>setGoalTitle(e.target.value)} className="w-full border px-4 py-2 rounded bg-white dark:bg-gray-800" />
          <div className="grid grid-cols-2 gap-4">
            <input type="number" min="1" step="0.5" value={targetHours} onChange={e=>setTargetHours(e.target.value)} placeholder="Target Hours" className="border px-4 py-2 rounded bg-white dark:bg-gray-800" />
            <input type="date" value={deadline} onChange={e=>setDeadline(e.target.value)} className="border px-4 py-2 rounded bg-white dark:bg-gray-800" />
          </div>
          <select value={courseId} onChange={e=>setCourseId(e.target.value)} className="border px-4 py-2 rounded w-full bg-white dark:bg-gray-800">
            <option value="">All Courses</option>
            {courses.map(c=> <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Notes (optional)" className="w-full border px-4 py-2 rounded bg-white dark:bg-gray-800" />
          <div className="flex space-x-3">
            <button onClick={handleAddGoal} className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Create Goal</button>
            <button onClick={()=>setShowAddForm(false)} className="px-4 py-2 border rounded hover:bg-gray-50">Cancel</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredGoals.length===0 && <div className="col-span-2 text-center py-12 text-gray-500 dark:text-gray-400">No goals yet.</div>}
        {filteredGoals.map(goal=>{
          const progress = calculateProgress(goal);
          const currentHours = getCurrentHours(goal);
          const course = goal.courseId ? courses.find(c=>c.id===goal.courseId) : null;
          const isOverdue = goal.deadline && new Date(goal.deadline) < new Date() && !goal.completed;

          return (
            <div key={goal.id} className={`bg-white dark:bg-gray-800 rounded-lg shadow p-6 transition-transform ${goal.completed?'opacity-75':'hover:scale-105'} ${isOverdue?'border-2 border-red-400':''}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className={`text-lg font-semibold ${goal.completed?'line-through text-gray-500':'text-gray-900 dark:text-gray-100'}`}>{goal.title}</h3>
                  {course ? <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{course.name}</p> : <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 flex items-center"><BookOpen className="w-3 h-3 mr-1"/>All Courses</p>}
                  {goal.deadline && <p className={`text-sm mt-1 ${isOverdue ? 'text-red-600 font-semibold' : 'text-gray-500 dark:text-gray-400'}`}>Due: {new Date(goal.deadline).toLocaleDateString()}{isOverdue && ' (Overdue)'}</p>}
                </div>
                <div className="flex space-x-2">
                  <button onClick={()=> toggleGoalComplete(goal.id)} className={`p-2 rounded-lg transition-colors ${goal.completed ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                    <Check className="w-5 h-5" />
                  </button>
                  <button onClick={()=> deleteGoal(goal.id)} className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-300">Progress</span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">{currentHours.toFixed(1)} / {goal.targetHours}h</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div className={`h-3 rounded-full transition-all ${progress >= 100 ? 'bg-green-500' : 'bg-indigo-500'}`} style={{ width: `${Math.min(progress, 100)}%` }} />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 text-right">{Math.min(progress, 100).toFixed(0)}% Complete</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
