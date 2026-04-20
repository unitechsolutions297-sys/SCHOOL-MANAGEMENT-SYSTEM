import Link from 'next/link';
import { Card } from '../components/Card';

export default function Dashboard() {
  const stats = [
    { label: 'Students', icon: '👥', href: '/students', color: 'bg-blue-500' },
    { label: 'Teachers', icon: '👨‍🏫', href: '/teachers', color: 'bg-green-500' },
    { label: 'Courses', icon: '📚', href: '/courses', color: 'bg-purple-500' },
    { label: 'Attendance', icon: '✓', href: '/attendance', color: 'bg-yellow-500' },
    { label: 'Grades', icon: '📊', href: '/grades', color: 'bg-red-500' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {stats.map(({ label, icon, href, color }) => (
          <Link key={label} href={href}>
            <div className={`${color} rounded-lg shadow-lg p-6 text-white cursor-pointer hover:shadow-xl transition-shadow transform hover:scale-105`}>
              <div className="text-4xl mb-2">{icon}</div>
              <div className="text-lg font-semibold">{label}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
        <Card title="Quick Stats">
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Students:</span>
              <span className="font-semibold">-</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Teachers:</span>
              <span className="font-semibold">-</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Courses:</span>
              <span className="font-semibold">-</span>
            </div>
          </div>
        </Card>

        <Card title="Recent Activities">
          <div className="space-y-3 text-sm text-gray-600">
            <p>🔵 No recent activities</p>
            <p>Navigate to different sections to manage the system.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
