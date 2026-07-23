import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { StatsCard } from '@/components/ui/stats-card';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { formatCurrency } from '@/lib/utils';
import { ChevronLeft, Mail, Phone, Star, Briefcase, DollarSign, Award } from 'lucide-react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const performanceData = [
  { metric: 'Quality', value: 95 }, { metric: 'Punctuality', value: 90 }, { metric: 'Speed', value: 85 },
  { metric: 'Communication', value: 92 }, { metric: 'Cleanliness', value: 88 },
];

export default function EmployeeDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-secondary-500 hover:text-secondary-700 mb-4">
          <ChevronLeft className="h-4 w-4" /> Back
        </button>

        <Card className="p-6">
          <div className="flex items-center gap-6">
            <Avatar name="Mike Johnson" size="xl" />
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Mike Johnson</h1>
                <Badge variant="success">Available</Badge>
              </div>
              <div className="flex items-center gap-4 mt-2 text-sm text-secondary-400">
                <span className="capitalize flex items-center gap-1"><Briefcase className="h-4 w-4" />Technician</span>
                <span className="flex items-center gap-1"><Mail className="h-4 w-4" />mike@homeserv.com</span>
                <span className="flex items-center gap-1"><Phone className="h-4 w-4" />+1 555-1234</span>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <StatsCard title="Completed Jobs" value={142} icon={<Award className="h-5 w-5" />} variant="primary" />
          <StatsCard title="Rating" value={4.9} icon={<Star className="h-5 w-5" />} variant="warning" />
          <StatsCard title="Total Earnings" value={formatCurrency(45000)} icon={<DollarSign className="h-5 w-5" />} variant="success" />
          <StatsCard title="This Month" value={formatCurrency(4200)} icon={<DollarSign className="h-5 w-5" />} variant="info" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Performance Rating</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={performanceData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="metric" tick={{ fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                  <Radar dataKey="value" stroke="#2563EB" fill="#2563EB" fillOpacity={0.2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Salary History</h2>
            <div className="space-y-3">
              {['Jan 2024', 'Dec 2023', 'Nov 2023'].map((month) => (
                <div key={month} className="flex items-center justify-between p-3 rounded-xl bg-secondary-50 dark:bg-secondary-800/50">
                  <div>
                    <p className="text-sm font-medium text-secondary-900 dark:text-white">{month}</p>
                    <p className="text-xs text-secondary-400">Paid on 1st</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{formatCurrency(4200)}</p>
                    <Badge variant="success" size="sm">Paid</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </motion.div>
    </div>
  );
}
