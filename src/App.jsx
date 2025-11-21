import React, { useState } from 'react';
import Header from './components/layout/Header';
import Dashboard from './components/dashboard/Dashboard';
import SessionsView from './components/sessions/SessionsView';
import CoursesView from './components/courses/CoursesView';
import CalendarView from './components/calendar/CalendarView';
import GoalsView from './components/goals/GoalsView';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Profile from './components/auth/Profile';
import Notifications from './components/common/Notifications';

export default function App() {
  // Authentication
  const [user, setUser] = useState(null);
  const [authPage, setAuthPage] = useState('login'); // 'login' or 'register'

  // Domain state
  const [courses, setCourses] = useState([
    { id: 1, name: 'React Development', color: 'bg-blue-500', totalHours: 0 },
    { id: 2, name: 'Data Structures', color: 'bg-green-500', totalHours: 0 },
    { id: 3, name: 'System Design', color: 'bg-purple-500', totalHours: 0 }
  ]);
  const [sessions, setSessions] = useState([]);
  const [goals, setGoals] = useState([]);
  const [activeView, setActiveView] = useState('dashboard');

  // Auth handlers
  const handleLogin = (data) => {
    if (data === 'register') return setAuthPage('register');
    setUser(data);
  };

  const handleRegister = (data) => {
    if (data === 'login') return setAuthPage('login');
    setUser(data);
  };

  const handleLogout = () => {
    setUser(null);
    setActiveView('dashboard');
  };

  // Sessions
  const addSession = (session) => {
    const newSession = { ...session, id: Date.now(), completed: false, date: new Date().toISOString() };
    setSessions(prev => [...prev, newSession]);
  };

  const toggleSessionComplete = (sessionId) => {
    setSessions(prev => prev.map(session => {
      if (session.id === sessionId) {
        const updated = { ...session, completed: !session.completed };
        if (updated.completed) {
          setCourses(courses.map(course =>
            course.id === session.courseId ? { ...course, totalHours: course.totalHours + session.duration } : course
          ));
        } else {
          setCourses(courses.map(course =>
            course.id === session.courseId ? { ...course, totalHours: Math.max(0, course.totalHours - session.duration) } : course
          ));
        }
        return updated;
      }
      return session;
    }));
  };

  const deleteSession = (sessionId) => {
    const session = sessions.find(s => s.id === sessionId);
    if (session && session.completed) {
      setCourses(courses.map(course =>
        course.id === session.courseId ? { ...course, totalHours: Math.max(0, course.totalHours - session.duration) } : course
      ));
    }
    setSessions(prev => prev.filter(s => s.id !== sessionId));
  };

  // Courses & Goals
  const addCourse = (courseName, color) => {
    const newCourse = { id: Date.now(), name: courseName, color, totalHours: 0 };
    setCourses(prev => [...prev, newCourse]);
  };

  const addGoal = (goal) => {
    const newGoal = { ...goal, id: Date.now(), completed: false, createdDate: new Date().toISOString() };
    setGoals(prev => [...prev, newGoal]);
  };

  const toggleGoalComplete = (goalId) => {
    setGoals(prev => prev.map(goal => goal.id === goalId ? { ...goal, completed: !goal.completed } : goal));
  };

  const deleteGoal = (goalId) => {
    setGoals(prev => prev.filter(g => g.id !== goalId));
  };

  // If not authenticated show auth pages
  if (!user) {
    return authPage === 'login' ? (
      <Login onLogin={handleLogin} />
    ) : (
      <Register onRegister={handleRegister} />
    );
  }

  // Main app UI
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header activeView={activeView} setActiveView={setActiveView} />
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Notifications (shown on dashboard by default) */}
        {activeView === 'dashboard' && (
          <Notifications sessions={sessions} goals={goals} user={user} />
        )}

        {activeView === 'dashboard' && (
          <Dashboard courses={courses} sessions={sessions} goals={goals} />
        )}

        {activeView === 'sessions' && (
          <SessionsView
            courses={courses}
            sessions={sessions}
            addSession={addSession}
            toggleSessionComplete={toggleSessionComplete}
            deleteSession={deleteSession}
          />
        )}

        {activeView === 'calendar' && (
          <CalendarView sessions={sessions} courses={courses} />
        )}

        {activeView === 'goals' && (
          <GoalsView
            courses={courses}
            goals={goals}
            addGoal={addGoal}
            toggleGoalComplete={toggleGoalComplete}
            deleteGoal={deleteGoal}
            sessions={sessions}
          />
        )}

        {activeView === 'courses' && (
          <CoursesView courses={courses} addCourse={addCourse} />
        )}

        {activeView === 'profile' && (
          <Profile
            user={user}
            courses={courses}
            sessions={sessions}
            goals={goals}
            onLogout={handleLogout}
            updateUser={(u) => setUser(u)}
          />
        )}
      </main>
    </div>
  );
}
