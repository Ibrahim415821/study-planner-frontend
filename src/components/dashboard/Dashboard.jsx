import React from 'react';
import { Clock, Check, BookOpen, Target } from 'lucide-react';
import StatCard from "./StatCard";
import CourseProgressBar from "./CourseProgressBar";



export default function Dashboard({ courses, sessions, goals }) {
  const completedSessions = sessions.filter(s => s.completed);
  const totalHours = courses.reduce((sum, course) => sum + (course.totalHours || 0), 0);
  const totalSessions = completedSessions.length;
  const activeGoalsCount = goals.filter(g => !g.completed).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Study Hours" value={totalHours.toFixed(1)} icon={Clock} color="bg-blue-500" />
        <StatCard title="Completed Sessions" value={totalSessions} icon={Check} color="bg-green-500" />
        <StatCard title="Active Courses" value={courses.length} icon={BookOpen} color="bg-purple-500" />
        <StatCard title="Active Goals" value={activeGoalsCount} icon={Target} color="bg-orange-500" />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 space-y-4">
        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Study Hours by Course</h3>
        <div className="space-y-3">
          {courses.map(course => {
            const courseCompletedSessions = completedSessions.filter(s => s.courseId === course.id);
            const progress = course.totalHours ? Math.min((courseCompletedSessions.length / course.totalHours) * 100, 100) : 0;
            return (
              <CourseProgressBar
                key={course.id}
                course={course}
                sessionsCount={courseCompletedSessions.length}
                progressPercent={progress.toFixed(0)}
              />
            );
          })}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {completedSessions.slice(-5).reverse().map(session => {
            const course = courses.find(c => c.id === session.courseId);
            return (
              <div key={session.id} className="flex items-center justify-between py-2 border-b last:border-b-0 rounded-lg hover:shadow-md transition-shadow px-2">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${course?.color}`}></div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">{session.title}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{course?.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{session.duration}h</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(session.scheduledDate).toLocaleDateString()}</p>
                </div>
              </div>
            );
          })}
          {completedSessions.length === 0 && <p className="text-gray-500 dark:text-gray-400 text-center py-4">No completed sessions yet</p>}
        </div>
      </div>
    </div>
  );
}
