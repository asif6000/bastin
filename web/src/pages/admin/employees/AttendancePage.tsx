import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { StatsCard } from '@/components/ui/stats-card';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, CalendarDays, Clock, CheckCircle, XCircle } from 'lucide-react';

const attendanceData: Record<number, string> = {
  1: 'present', 2: 'present', 3: 'present', 4: 'absent', 5: 'present',
  6: 'present', 7: 'present', 8: 'present', 9: 'late', 10: 'present',
  11: 'present', 12: 'present', 13: 'present', 14: 'present',
};

export default function AttendancePage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const present = Object.values(attendanceData).filter((v) => v === 'present').length;
  const absent = Object.values(attendanceData).filter((v) => v === 'absent').length;
  const late = Object.values(attendanceData).filter((v) => v === 'late').length;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Attendance</h1>
        <p className="text-sm text-secondary-400 mt-1">Track employee attendance</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatsCard title="Present" value={present} icon={<CheckCircle className="h-5 w-5" />} variant="success" />
        <StatsCard title="Absent" value={absent} icon={<XCircle className="h-5 w-5" />} variant="danger" />
        <StatsCard title="Late" value={late} icon={<Clock className="h-5 w-5" />} variant="warning" />
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => setCurrentDate(new Date(year, month - 1, 1))} className="p-2 rounded-xl hover:bg-secondary-100 dark:hover:bg-secondary-800">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <h2 className="text-lg font-bold text-secondary-900 dark:text-white">{monthName}</h2>
          <button onClick={() => setCurrentDate(new Date(year, month + 1, 1))} className="p-2 rounded-xl hover:bg-secondary-100 dark:hover:bg-secondary-800">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div key={d} className="text-center text-xs font-semibold text-secondary-400 py-2">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDay }).map((_, i) => <div key={`e-${i}`} />)}
          {days.map((day) => {
            const status = attendanceData[day];
            return (
              <div key={day} className={`p-2 rounded-xl text-center text-sm font-medium ${status === 'present' ? 'bg-success/10 text-success' : status === 'absent' ? 'bg-danger/10 text-danger' : status === 'late' ? 'bg-warning/10 text-warning' : 'text-secondary-400'}`}>
                {day}
                {status && <div className={`h-1.5 w-1.5 rounded-full mx-auto mt-1 ${status === 'present' ? 'bg-success' : status === 'absent' ? 'bg-danger' : 'bg-warning'}`} />}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
