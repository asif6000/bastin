import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const dayJobs: Record<number, { time: string; title: string; status: string }[]> = {
  15: [
    { time: '10:00 AM', title: 'AC Repair - John Doe', status: 'completed' },
    { time: '2:00 PM', title: 'Plumbing - Jane Smith', status: 'in_progress' },
  ],
  16: [
    { time: '9:00 AM', title: 'Electrical - Bob Wilson', status: 'scheduled' },
  ],
  18: [
    { time: '11:00 AM', title: 'Cleaning - Alice Brown', status: 'scheduled' },
    { time: '3:00 PM', title: 'Painting - Charlie Davis', status: 'scheduled' },
  ],
};

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Calendar</h1>
        <p className="text-sm text-secondary-400 mt-1">Manage your schedule</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <button onClick={prevMonth} className="p-2 rounded-xl hover:bg-secondary-100 dark:hover:bg-secondary-800">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <h2 className="text-lg font-bold text-secondary-900 dark:text-white">{monthName}</h2>
              <button onClick={nextMonth} className="p-2 rounded-xl hover:bg-secondary-100 dark:hover:bg-secondary-800">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <div key={d} className="text-center text-xs font-semibold text-secondary-400 py-2">{d}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {days.map((day) => {
                const hasJobs = dayJobs[day];
                const isToday = new Date().getDate() === day && new Date().getMonth() === month && new Date().getFullYear() === year;
                return (
                  <button
                    key={day}
                    className={`relative p-2 rounded-xl text-sm font-medium transition-all hover:bg-secondary-50 dark:hover:bg-secondary-800 ${isToday ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-700' : ''}`}
                  >
                    <span>{day}</span>
                    {hasJobs && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-primary-500" />
                    )}
                  </button>
                );
              })}
            </div>
          </Card>
        </div>

        <Card className="p-6">
          <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Jobs on Selected Day</h2>
          <div className="space-y-3">
            {Object.entries(dayJobs).flatMap(([day, jobs]) =>
              jobs.map((job, i) => (
                <div key={`${day}-${i}`} className="p-3 rounded-xl bg-secondary-50 dark:bg-secondary-800/50">
                  <div className="flex items-center justify-between mb-1">
                    <Badge variant={job.status === 'completed' ? 'success' : job.status === 'in_progress' ? 'info' : 'default'} size="sm">
                      {job.time}
                    </Badge>
                  </div>
                  <p className="text-sm font-medium text-secondary-900 dark:text-white">{job.title}</p>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
