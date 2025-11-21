import { useEffect } from 'react';
import { Bell, AlertTriangle } from 'lucide-react';

export default function Notifications({ sessions, goals, user }) {
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    const lastShown = localStorage.getItem('dailyReminderShown');
    const today = new Date().toDateString();

    if (lastShown !== today) {
      showNotification('Daily Study Reminder', "Don't forget to study today! 🔥");
      localStorage.setItem('dailyReminderShown', today);
    }
  }, []);

  useEffect(() => {
    goals.forEach((goal) => {
      if (!goal.deadline) return;
      const now = new Date();
      const diff = new Date(goal.deadline) - now;
      const daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));
      if (daysLeft === 1) {
        showNotification('Goal Deadline Near', `Your goal "${goal.title}" is due tomorrow.`);
      }
    });
  }, [goals]);

  const showNotification = (title, body) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body });
    }
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-800 shadow rounded-xl">
      <h2 className="text-xl font-semibold flex items-center gap-2 mb-3 text-gray-900 dark:text-gray-100">
        <Bell className="w-5 h-5" /> Notifications
      </h2>

      <div className="space-y-3">
        {goals.some((g) => g.deadline) ? (
          goals.map((goal) => {
            const now = new Date();
            const diff = new Date(goal.deadline) - now;
            const daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));
            if (daysLeft <= 3 && daysLeft > 0) {
              return (
                <div
                  key={goal.id}
                  className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 p-3 rounded-lg flex items-center gap-2"
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>
                    <strong>{goal.title}</strong> is due in {daysLeft} day{daysLeft !== 1 ? 's' : ''}.
                  </span>
                </div>
              );
            }
            return null;
          })
        ) : (
          <p className="text-gray-500 dark:text-gray-400">No notifications right now.</p>
        )}
      </div>
    </div>
  );
}
